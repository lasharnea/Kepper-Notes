import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// A pool replaces dead connections automatically, so a database restart doesn't break the app.
const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  keepAlive: true,
  connectionTimeoutMillis: 10000,
});
db.on("error", (err) => {
  console.error("Unexpected database error", err);
});

// Retry at startup in case the database is still booting.
for (let attempt = 1; ; attempt++) {
  try {
    await db.query("SELECT 1");
    break;
  } catch (err) {
    if (attempt >= 10) throw err;
    console.error(`Database not ready (attempt ${attempt}), retrying...`, err.message);
    await new Promise((r) => setTimeout(r, 3000));
  }
}

await db.query(`
  CREATE TABLE IF NOT EXISTS notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

// GET all notes
app.get("/api/notes", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM notes ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// POST a new note
app.post("/api/notes", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const result = await db.query(
      "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error creating note:", error);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// DELETE a note
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM notes WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ message: "Note deleted successfully", note: result.rows[0] });
  } catch (error) {
    console.error("Error deleting note:", error);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

// UPDATE a note
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const result = await db.query(
      "UPDATE notes SET title = $1, content = $2 WHERE id = $3 RETURNING *",
      [title, content, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating note:", error);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// Health check endpoint
app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ message: "Backend is running!" });
  } catch (error) {
    res.status(503).json({ error: "Database unavailable" });
  }
});

app.use(express.static("dist"));

app.listen(port, "0.0.0.0", () => {
  console.log(`Keeper Notes running on port ${port}`);
});
