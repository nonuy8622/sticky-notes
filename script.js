const notesContainer = document.getElementById("notes");
const addBtn = document.getElementById("addNote");

function getNotes(){

return JSON.parse(localStorage.getItem("notes") || "[]");

}

function saveNotes(notes){

localStorage.setItem("notes",JSON.stringify(notes));

}

function renderNotes(){

notesContainer.innerHTML="";

const notes = getNotes();

notes.forEach((text,index)=>{

const note = document.createElement("div");

note.className="note";

note.innerHTML=`

<div class="pin">📌</div>

<textarea>${text}</textarea>

<span class="delete">🗑</span>

`;

const textarea = note.querySelector("textarea");

const deleteBtn = note.querySelector(".delete");

textarea.addEventListener("input",()=>{

notes[index] = textarea.value;

saveNotes(notes);

});

deleteBtn.addEventListener("click",()=>{

notes.splice(index,1);

saveNotes(notes);

renderNotes();

});

notesContainer.appendChild(note);

});

}

addBtn.addEventListener("click",()=>{

const notes = getNotes();

notes.push("");

saveNotes(notes);

renderNotes();

});

renderNotes();