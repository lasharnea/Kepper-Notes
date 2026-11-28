import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
import axios from "axios";

if (import.meta.env.PROD && !import.meta.env.VITE_API_URL) {
  throw new Error("VITE_API_URL must be set when building for production.");
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);

  // Fetch notes from backend
  useEffect(() => {
    fetchNotes();
  }, []);

  function fetchNotes() {
    axios.get(API_URL)
      .then(response => {
        setNotes(response.data);
      })
      .catch(error => {
        console.error("Error fetching notes:", error);
      });
  }

  // Add note to backend
  function addNote(newNote) {
    axios.post(API_URL, newNote)
      .then(response => {
        // Add the newly created note (with database ID) to state
        setNotes(prevNotes => [...prevNotes, response.data]);
      })
      .catch(error => {
        console.error("Error adding note:", error);
      });
  }

  // Delete note from backend
  function deleteNote(id) {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        // Remove the note from state
        setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
      })
      .catch(error => {
        console.error("Error deleting note:", error);
      });
  }

  // Edit note on backend
  function editNote(id, updatedNote) {
    axios.put(`${API_URL}/${id}`, updatedNote)
      .then(response => {
        // Update the note in state with the updated data
        setNotes(prevNotes =>
          prevNotes.map(note => note.id === id ? response.data : note)
        );
      })
      .catch(error => {
        console.error("Error editing note:", error);
      });
  }
  
  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {notes.map((noteItem) => {
        return (
          <Note
            key={noteItem.id}
            id={noteItem.id}
            title={noteItem.title}
            content={noteItem.content}
            date={noteItem.created_at}
            onDelete={deleteNote}
            onEdit={editNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
