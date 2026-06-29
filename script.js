import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

const todosRef = collection(db, 'todos');
const todosQuery = query(todosRef, orderBy('createdAt', 'asc'));

let todos = [];

function render() {
  list.innerHTML = '';
  emptyMessage.classList.toggle('hidden', todos.length > 0);

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleComplete(todo.id, !todo.completed));

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;
    text.addEventListener('dblclick', () => startEdit(todo.id));

    const editBtn = document.createElement('button');
    editBtn.className = 'icon-btn edit';
    editBtn.textContent = '✏️';
    editBtn.title = '수정';
    editBtn.addEventListener('click', () => startEdit(todo.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'icon-btn delete';
    deleteBtn.textContent = '🗑️';
    deleteBtn.title = '삭제';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.append(checkbox, text, editBtn, deleteBtn);
    list.appendChild(li);
  });
}

async function addTodo(text) {
  try {
    const ref = await addDoc(todosRef, { text, completed: false, createdAt: Date.now() });
    console.log('할 일 추가 성공, 문서 ID:', ref.id);
  } catch (err) {
    console.error('할 일 추가 실패:', err);
    alert('할 일 추가 실패: ' + err.message);
  }
}

async function deleteTodo(id) {
  await deleteDoc(doc(db, 'todos', id));
}

async function toggleComplete(id, completed) {
  await updateDoc(doc(db, 'todos', id), { completed });
}

async function updateText(id, text) {
  await updateDoc(doc(db, 'todos', id), { text });
}

function startEdit(id) {
  const li = list.querySelector(`[data-id="${id}"]`);
  const todo = todos.find((t) => t.id === id);
  if (!li || !todo) return;

  li.innerHTML = '';

  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'todo-edit-input';
  editInput.value = todo.text;

  const saveBtn = document.createElement('button');
  saveBtn.className = 'icon-btn edit';
  saveBtn.textContent = '✅';
  saveBtn.title = '저장';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'icon-btn delete';
  cancelBtn.textContent = '✖️';
  cancelBtn.title = '취소';

  const commit = async () => {
    const newText = editInput.value.trim();
    if (newText && newText !== todo.text) {
      await updateText(id, newText);
    } else {
      render();
    }
  };

  saveBtn.addEventListener('click', commit);
  cancelBtn.addEventListener('click', render);
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') render();
  });

  li.append(editInput, saveBtn, cancelBtn);
  editInput.focus();
  editInput.select();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  await addTodo(text);
  input.focus();
});

onSnapshot(todosQuery, (snapshot) => {
  todos = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  render();
});
