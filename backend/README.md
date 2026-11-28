# Keeper App - Backend Setup

## Prerequisites

- PostgreSQL installed and running
- Node.js installed

## Setup Steps

### 1. Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create a new database
CREATE DATABASE keeper_notes;

# Connect to the new database
\c keeper_notes

# Run the setup.sql file to create the table
\i setup.sql

# Or paste the SQL commands directly from setup.sql
```

### 2. Update Database Connection

Edit `index.js` and update the connection string:

```javascript
const pool = new pg.Pool({
  connectionString:
    "postgresql://your_username:your_password@localhost:5432/keeper_notes",
});
```

Or set the `DATABASE_URL` environment variable:

```bash
# Windows
set DATABASE_URL=postgresql://user:password@localhost:5432/keeper_notes

# Mac/Linux
export DATABASE_URL=postgresql://user:password@localhost:5432/keeper_notes
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Backend Server

```bash
npm run dev
```

The backend will run on `http://localhost:3000`

## API Endpoints

- **GET** `/api/notes` - Get all notes
- **POST** `/api/notes` - Create a new note (body: { title, content })
- **PUT** `/api/notes/:id` - Update a note
- **DELETE** `/api/notes/:id` - Delete a note
- **GET** `/api/health` - Health check

## Example Requests

### Create a note

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "My Note", "content": "This is the content"}'
```

### Get all notes

```bash
curl http://localhost:3000/api/notes
```

### Delete a note

```bash
curl -X DELETE http://localhost:3000/api/notes/1
```
