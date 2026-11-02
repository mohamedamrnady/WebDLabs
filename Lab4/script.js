const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const list = document.getElementById('tasks');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === '') return;

  addTask(text);
  input.value = '';
  input.focus();
});

function addTask(text) {
  const item = document.createElement('li');
  item.className = 'task';

  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const name = document.createElement('span');
  name.textContent = text;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'delete';
  remove.textContent = 'Delete';

  remove.addEventListener('click', function () {
    item.remove();
  });

  label.appendChild(checkbox);
  label.appendChild(name);
  item.appendChild(label);
  item.appendChild(remove);
  list.appendChild(item);
}
