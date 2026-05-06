const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtaXJpeWFsYWt1bmRoYW5AZ21haWwuY29tIiwiZXhwIjoxNzc4MDY0OTgzLCJpYXQiOjE3NzgwNjQwODMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1NTUwZGNkYi0zYWYxLTQxNmMtYTRjZC0zYzM1MTEwZTQzM2UiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwic3ViIjoiNDBjZDNkNjMtNGE2NS00YWJmLWE4NzItNjU0NjdjMGRlOGQ2In0sImVtYWlsIjoibWlyaXlhbGFrdW5kaGFuQGdtYWlsLmNvbSIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwicm9sbE5vIjoiYW0uYWkudTRhaWQyMzA0OSIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6IjQwY2QzZDYzLTRhNjUtNGFiZi1hODcyLTY1NDY3YzBkZThkNiIsImNsaWVudFNlY3JldCI6ImZoQXR5RHFBYkhEUnBWZnoifQ.8gLAAeLH7t8QCl5fqvw1bSBWgV1GfDf2sA_k2n8vUBo";

const LOG_API = "http://20.244.56.144/evaluation-service/logs";

const VALID_STACKS = ["backend", "frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES = ["cache", "controller", "cron_job", "db", "domain"];

async function Log(stack, level, pkg, message) {
  if (!VALID_STACKS.includes(stack)) {
    return false;
  }
  if (!VALID_LEVELS.includes(level)) {
    return false;
  }
  if (!VALID_PACKAGES.includes(pkg)) {
    return false;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(LOG_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      signal: controller.signal,
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });
    clearTimeout(timeoutId);

    return response.ok;
  } catch (err) {
    return false;
  }
}

module.exports = { Log };