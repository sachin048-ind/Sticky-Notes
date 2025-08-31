const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Available smiley color classes
const colors = ["color1", "color2", "color3", "color4", "color5"];

// Load saved notes on page load
window.onload = function() {
  const savedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
  savedNotes.forEach(note => createNote(note.text, note.color));
};

// Create a new note
function createNote(text = "", colorClass = randomColor()) {
  const note = document.createElement("div");
  note.className = "note " + colorClass;

  const textarea = document.createElement("textarea");
  textarea.value = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = () => {
    note.remove();
    saveNotes();
  };

  textarea.oninput = saveNotes;

  note.appendChild(textarea);
  note.appendChild(deleteBtn);
  notesContainer.appendChild(note);
  saveNotes();
}

// Save all notes to localStorage
function saveNotes() {
  const notes = Array.from(document.querySelectorAll(".note")).map(n => {
    return {
      text: n.querySelector("textarea").value,
      color: colors.find(c => n.classList.contains(c)) || "color1"
    };
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Add new note on button click
addNoteBtn.onclick = () => createNote();

// Pick a random smiley color class
function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}
