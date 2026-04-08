# Daily Journal API

A simple backend service to manage daily journal entries with date-based organization.

## Features
- Create journal entries with date tags.
- Retrieve all journal entries.
- Retrieve journal entries for a specific date (YYYY-MM-DD).

## Setup instructions

1. Clone or copy the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. The API will be available at `http://localhost:3000`.

## Endpoints

### 1. Create a Journal Entry
- **Endpoint:** `POST /api/journal`
- **Request Body:**
  ```json
  {
    "date": "2026-04-05",
    "content": "Today I spent time coding a new API.",
    "tags": ["coding", "work", "productive"]
  }
  ```
- **Response:** `201 Created` with the newly created entry.

### 2. Get All Entries
- **Endpoint:** `GET /api/journal`
- **Optional Query Params:** `?date=2026-04-05`
- **Response:** `200 OK` with an array of all entries (or filtered by date).

### 3. Get Entries for a Specific Date (Path Parameter)
- **Endpoint:** `GET /api/journal/:date`
- **Example:** `GET /api/journal/2026-04-05`
- **Response:** `200 OK` with an array of entries for that date.

## Schema
A journal entry object contains:
- `id`: Unique string (timestamp-based).
- `date`: Date string in `YYYY-MM-DD` format.
- `content`: Text content of the entry.
- `tags`: Array of strings for tags.
- `createdAt`: ISO 8601 timestamp.

## Storage
Entries are stored locally in a file named `journal.json` for persistence.
