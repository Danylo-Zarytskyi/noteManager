"use client";
import { useState } from "react";

export default function NoteManager() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  const createNote = () => {
    const newNote = { id: Date.now(), title, text };
    setNotes([...notes, newNote]);
    setTitle("");
    setText("");
  };

  const handleChangeTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  const deleteNote = (id) => {
    setNotes(
      notes.filter((note_) => {
        return note_.id !== id;
      }),
    );
  };

  return (
    <div className="h-180 w-100 bg-white rounded-4xl shadow-[0_0_20px_rgba(255,255,255,0.5)] dark:bg-gray-800">
      <div className="h-30 w-full bg-gray-700 rounded-t-4xl shadow-[0_12px_20px_-10px_rgba(0,0,0,0.4)]">
        <h1 className="text-white text-2xl font-bold p-12 ml-[17%]">
          Note Manager
        </h1>
      </div>
      <div className="flex flex-col h-150 w-full p-5">
        <input
          type="text"
          placeholder="Search ..."
          className="w-[50%] mx-auto bg-gray-200 text-gray-800 placeholder:text-gray-500 border border-gray-300 rounded-md"
        />
        <div className="flex flex-col items-center mt-5">
          <h1 className="text-xl font-bold">Add new note</h1>
          <input
            type="text"
            placeholder="Title..."
            className="w-[50%] mt-2 bg-gray-200 text-gray-800 placeholder:text-gray-500 border border-gray-300 rounded-md"
            value={title}
            onChange={handleChangeTitle}
          ></input>{" "}
          <input
            type="text"
            placeholder="Text..."
            className="w-[50%] mt-2 bg-gray-200 text-gray-800 placeholder:text-gray-500 border border-gray-300 rounded-md"
            value={text}
            onChange={handleChangeText}
          ></input>
        </div>
        <button
          onClick={createNote}
          className="w-[50%] mt-5 mx-auto bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600"
        >
          Add Note
        </button>
        <div className="h-[90%] w-[90%] mt-5 mx-auto bg-gray-100 dark:bg-gray-700 rounded-md overflow-y-auto flex flex-col items-center">
          <div className="font-bold text-lg p-2">Note List</div>
          {notes.map((note) => (
            <div
              key={note.id}
              className="w-[90%] bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 p-2 m-2 rounded-md shadow-md"
            >
              <button
                onClick={() => deleteNote(note.id)}
                className="text-red-500 hover:text-red-700 float-right"
              >
                Delete
              </button>
              <h2 className="font-bold">{note.title}</h2>
              <p>{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
