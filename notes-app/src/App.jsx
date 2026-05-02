import { useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("Study");
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  // CREATE + UPDATE
  const handleSubmit = () => {
    if (!title || !content) return;

    const newNote = { title, content, tag };

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = newNote;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, newNote]);
    }

    setTitle("");
    setContent("");
    setTag("Study");
  };

  // DELETE
  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  // EDIT
  const editNote = (index) => {
    const n = notes[index];
    setTitle(n.title);
    setContent(n.content);
    setTag(n.tag);
    setEditIndex(index);
  };

  // SEARCH + FILTER
  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase()) ||
      n.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Notes Organizer</h1>

      {/* FORM */}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br /><br />

      <select value={tag} onChange={(e) => setTag(e.target.value)}>
        <option>Study</option>
        <option>Personal</option>
        <option>Work</option>
      </select>

      <br /><br />

      <button onClick={handleSubmit}>
        {editIndex !== null ? "Update Note" : "Add Note"}
      </button>

      <br /><br />

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search notes..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* NOTES LIST */}
      <ul>
        {filteredNotes.map((n, index) => (
          <li key={index}>
            <h3>{n.title}</h3>
            <p>{n.content}</p>
            <small>{n.tag}</small>
            <br />
            <button onClick={() => editNote(index)}>✏️</button>
            <button onClick={() => deleteNote(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;