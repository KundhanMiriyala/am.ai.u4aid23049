const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtaXJpeWFsYWt1bmRoYW5AZ21haWwuY29tIiwiZXhwIjoxNzc4MDU2Nzk4LCJpYXQiOjE3NzgwNTU4OTgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjNDMwZmNhZC1iZDg3LTRkMDEtOGY2Zi00OWEyYTVlNTVjNTkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwic3ViIjoiNDBjZDNkNjMtNGE2NS00YWJmLWE4NzItNjU0NjdjMGRlOGQ2In0sImVtYWlsIjoibWlyaXlhbGFrdW5kaGFuQGdtYWlsLmNvbSIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwicm9sbE5vIjoiYW0uYWkudTRhaWQyMzA0OSIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6IjQwY2QzZDYzLTRhNjUtNGFiZi1hODcyLTY1NDY3YzBkZThkNiIsImNsaWVudFNlY3JldCI6ImZoQXR5RHFBYkhEUnBWZnoifQ.n4rnr2GtCpJFY4Ra-yCtVUI4PAGJsUxELbqdZNGcImU";

const BASE_URL = "http://20.207.122.201/evaluation-service";

const API = {
  NOTIFICATIONS: `${BASE_URL}/notifications`,
};

const AUTH_HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${ACCESS_TOKEN}`,
};

// Type weights for priority scoring: Placement > Result > Event
const NOTIFICATION_TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const PORT = 3002;

module.exports = { API, AUTH_HEADERS, NOTIFICATION_TYPE_WEIGHT, PORT };