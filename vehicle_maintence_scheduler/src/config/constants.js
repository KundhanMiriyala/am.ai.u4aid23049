const ACCESS_TOKEN =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtaXJpeWFsYWt1bmRoYW5AZ21haWwuY29tIiwiZXhwIjoxNzc4MDY0OTgzLCJpYXQiOjE3NzgwNjQwODMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1NTUwZGNkYi0zYWYxLTQxNmMtYTRjZC0zYzM1MTEwZTQzM2UiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwic3ViIjoiNDBjZDNkNjMtNGE2NS00YWJmLWE4NzItNjU0NjdjMGRlOGQ2In0sImVtYWlsIjoibWlyaXlhbGFrdW5kaGFuQGdtYWlsLmNvbSIsIm5hbWUiOiJrdW5kaGFuIG1pcml5YWxhIiwicm9sbE5vIjoiYW0uYWkudTRhaWQyMzA0OSIsImFjY2Vzc0NvZGUiOiJQVEJNbVEiLCJjbGllbnRJRCI6IjQwY2QzZDYzLTRhNjUtNGFiZi1hODcyLTY1NDY3YzBkZThkNiIsImNsaWVudFNlY3JldCI6ImZoQXR5RHFBYkhEUnBWZnoifQ.8gLAAeLH7t8QCl5fqvw1bSBWgV1GfDf2sA_k2n8vUBo";


const BASE_URL = "http://20.244.56.144/evaluation-service";

const API = {
  DEPOTS: `${BASE_URL}/depots`,
  VEHICLES: `${BASE_URL}/vehicles`,
};

const AUTH_HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${ACCESS_TOKEN}`,
};

const PORT = 3001;

module.exports = { API, AUTH_HEADERS, PORT };