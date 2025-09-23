document.getElementById('addBtn').addEventListener('click', addTask);

function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') return;

  // 4. Create list item
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;

  // 5. Toggle complete
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // 6. Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'X';
  removeBtn.className = 'remove-btn';
  removeBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);

  document.getElementById('taskList').appendChild(li);

  // Clear input
  input.value = '';
  input.focus();
}
