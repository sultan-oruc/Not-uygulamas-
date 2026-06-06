const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const noteList = document.getElementById('noteList');
const noteCountSpan = document.getElementById('noteCount');
const clearAllBtn = document.getElementById('clearAllBtn');

let notes = [];


function addNote() {
    const text = noteInput.value.trim();

    if (text === "") {
        alert("Boş not ekleyemezsiniz!");
        return;
    }

    notes.push(text);
    noteInput.value = "";
    renderNotes();
}


function deleteNote(index) {
    notes.splice(index, 1); 
    renderNotes();
}


function clearAll() {
    if (notes.length > 0 && confirm("Tüm notlar silinecek. Emin misiniz?")) {
        notes = [];
        renderNotes();
    }
}


function renderNotes() {
    noteList.innerHTML = ""; 
    
    notes.forEach((note, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${note}</span> 
            <button onclick="deleteNote(${index})" class="delete-btn">Sil</button>
        `;
        noteList.appendChild(li);
    });

    noteCountSpan.innerText = notes.length;
}


addBtn.addEventListener('click', addNote);
clearAllBtn.addEventListener('click', clearAll);

noteInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addNote();
    }
});