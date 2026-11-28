import React, { useState } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

function Note(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(props.title);
  const [editedContent, setEditedContent] = useState(props.content);

  function handleDelete() {
    props.onDelete(props.id);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  function handleSave() {
    props.onEdit(props.id, {
      title: editedTitle,
      content: editedContent
    });
    setIsEditing(false);
  }

  function handleCancel() {
    setEditedTitle(props.title);
    setEditedContent(props.content);
    setIsEditing(false);
  }

  return (
    <div className="note">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="note-edit-input"
            placeholder="Title"
          />
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="note-edit-textarea"
            placeholder="Content"
          />
          <div className="note-buttons">
            <button onClick={handleSave}><SaveIcon /></button>
            <button onClick={handleCancel}><CancelIcon /></button>
            <button onClick={handleDelete}><DeleteIcon /></button>
          </div>
        </>
      ) : (
        <>
          <h1>{props.title}</h1>
          <p>{props.content}</p>
         
          <div className="note-buttons">
            {props.date && (
              <small className="note-date">
                {new Date(props.date).toLocaleDateString("en-GB")}
              </small>
            )}
            <button onClick={handleEdit}><EditIcon /></button>
            <button onClick={handleDelete}><DeleteIcon /></button>
          </div>
        </>
      )}
    </div>
  );
}

export default Note;
