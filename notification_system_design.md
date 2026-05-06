# Notification System Design

## Stage 1

Design the notification platform around clear resources and predictable JSON contracts.

Core endpoints:

```http
GET /api/notifications
GET /api/notifications/priority?limit=10
GET /api/notifications/stream
POST /api/notifications/:id/read
```

Suggested notification shape:

```json
{
	"id": "uuid",
	"studentId": 1042,
	"type": "Placement",
	"message": "CSX Corporation hiring",
	"isRead": false,
	"createdAt": "2026-04-22T17:51:18Z"
}
```

The API should keep the contract small and stable. `type`, `message`, `isRead`, and `createdAt` are enough for the inbox, while `studentId` drives filtering and personalization. For real-time delivery, use server-sent events or WebSockets so the UI can receive new notifications without reloading the page.

## Stage 2

Use PostgreSQL for durable storage and indexing, since notifications have strong read patterns and require transactional writes for delivery tracking.

Recommended tables:

```sql
CREATE TABLE notifications (
	id UUID PRIMARY KEY,
	student_id INT NOT NULL,
	type VARCHAR(20) NOT NULL,
	message TEXT NOT NULL,
	is_read BOOLEAN NOT NULL DEFAULT FALSE,
	created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notification_events (
	id UUID PRIMARY KEY,
	notification_id UUID NOT NULL REFERENCES notifications(id),
	channel VARCHAR(20) NOT NULL,
	status VARCHAR(20) NOT NULL,
	created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Useful indexes:

```sql
CREATE INDEX idx_notifications_student_read_created
	ON notifications (student_id, is_read, created_at DESC);

CREATE INDEX idx_notifications_type_created
	ON notifications (type, created_at DESC);
```

As volume grows, partition by time or tenant/student cohort, and archive old read notifications. That keeps hot inbox queries fast while avoiding oversized tables.

## Stage 3

The query below is accurate if each row represents a notification for one student:

```sql
SELECT *
FROM notifications
WHERE student_id = 1042 AND is_read = false
ORDER BY created_at DESC;
```

It is slow when the table is large because the database must filter many rows and then sort the remaining unread rows. A single-column index on `student_id` is not enough; it still leaves `is_read` and `created_at` to be resolved inefficiently. The best fix is a composite index on `(student_id, is_read, created_at DESC)`.

Adding indexes on every column is not a good idea. Every extra index makes inserts and updates slower, consumes storage, and increases maintenance cost. Index only what matches real access patterns.

Placement notifications from the last 7 days:

```sql
SELECT student_id, id, message, created_at
FROM notifications
WHERE type = 'Placement'
	AND created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;
```

## Stage 4

If notifications are fetched on every page load for every student, the database becomes the bottleneck. The right fix is a cache-aside layer with Redis in front of the database.

Flow:

1. Check Redis for the student inbox.
2. If present, return the cached list immediately.
3. If missing, read from PostgreSQL, populate Redis with a TTL, and return the data.
4. Invalidate or refresh the cache when a notification is created or marked as read.

This reduces repeated read load and improves perceived latency. The tradeoff is that cache invalidation adds complexity and the cache can be briefly stale, so updates should trigger targeted invalidation.

## Stage 5

The sequential `notify_all` loop is fragile because it blocks on each send, mixes database work with delivery work, and stops being safe as soon as one email fails.

Better design: persist the notification first, enqueue delivery jobs, and process them asynchronously with retries.

```text
function notify_all(student_ids, message):
	begin transaction
	notification_id = save_notification(message)
	for student_id in student_ids:
		save_outbox(notification_id, student_id, "pending")
	commit transaction

	publish jobs for the outbox records

worker(job):
	try send email and app push
	on success mark delivered
	on failure increment retry_count and retry later
```

Saving to the database and sending email should not be a single synchronous step. The database is the source of truth; delivery is an asynchronous side effect. This design is reliable, faster, and easier to retry without duplicating notifications.

## Stage 6

The priority inbox should order unread notifications by type weight first, then by recency. The code in `notification_app_be/src/algorithms/priorityInbox.js` already does this by computing a score from the notification type and timestamp, then returning the top N items.

For small batches, sorting is acceptable. For a continuously growing stream, a min-heap of fixed size 10 is better because it keeps only the best candidates in memory and updates in logarithmic time per notification.

Priority rules:

```text
Placement > Result > Event
Within the same type, newer notifications rank higher
```

That keeps the inbox focused on the most valuable unread items while remaining simple to maintain.