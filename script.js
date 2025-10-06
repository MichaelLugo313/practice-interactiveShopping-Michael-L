function addItem() {
  const input = document.getElementById('itemInput');
  const itemText = input.value.trim();
  
  // Check for empty input
  if (itemText === '') return; 
  const list = document.getElementById('shoppingList');
  const li = document.createElement('li');
  
  // Create text
  const textSpan = document.createElement('span');
  textSpan.textContent = itemText + " - ";
  
  // Create Remove button
  const removeButton = document.createElement('button');
  removeButton.textContent = 'Remove';
  removeButton.onclick = () => li.remove();
  
  // Create Edit button
  const editButton = document.createElement('button');
  editButton.textContent = 'Edit';
  editButton.onclick = () => editItem(li, textSpan, editButton);
  
  // Append elements to list item
  li.appendChild(textSpan);
  li.appendChild(editButton);
  li.appendChild(removeButton);
  list.appendChild(li);
  
  // Clear input
  input.value = '';
}

function editItem(li, textSpan, editButton) {
  // Replace text with input field
  const input = document.createElement('input');
  input.type = 'text';
  input.value = textSpan.textContent;
  li.replaceChild(input, textSpan);
  
  // Change Edit button to Save
  editButton.textContent = 'Save';
  editButton.onclick = () => saveItem(li, input, textSpan, editButton);
}

function saveItem(li, input, textSpan, editButton) {
  const newText = input.value.trim();
  if (newText === '') return; // Prevent empty text
  
  // Update text and revert to span
  textSpan.textContent = newText;
  li.replaceChild(textSpan, input);
  
  // Revert Save button to Edit
  editButton.textContent = 'Edit';
  editButton.onclick = () => editItem(li, textSpan, editButton);
}