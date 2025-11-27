// 1. Get references to the HTML elements using their IDs
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// 2. Function to create and add a new task item
function addTask() {
    // Get the text from the input, and remove extra spaces
    const taskText = taskInput.value.trim(); 

    // Stop if the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item (<li>)
    const listItem = document.createElement('li');
    // Set the text content of the list item
    listItem.textContent = taskText;

    // Create a delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'X';
    deleteButton.className = 'delete-btn'; // Use a class for styling/identification

    // Add event listeners to the new task item
    
    // Toggle completion status when the list item is clicked
    listItem.addEventListener('click', function() {
        listItem.classList.toggle('completed'); 
    });

    // Delete the task when the 'X' button is clicked
    deleteButton.addEventListener('click', function(event) {
        event.stopPropagation(); // Stop the click from triggering the listItem event
        listItem.remove();
    });

    // Put the delete button inside the list item
    listItem.appendChild(deleteButton);
    
    // Add the new task item to the main list (<ul>)
    taskList.appendChild(listItem);

    // Clear the input field after adding the task
    taskInput.value = '';
}

// 3. Attach the addTask function to the "Add" button click event
addButton.addEventListener('click', addTask);

// BONUS: Allow adding a task by pressing the Enter key
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});