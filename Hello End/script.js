let tasks = []; 

    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

   
    function handleAddTask() {
        const taskText = taskInput.value.trim();
        if (!taskText) return; 
        const task = { text: taskText, completed: false };
        tasks.push(task);

        renderTasks();

        taskInput.value = '';
    }
    function handleDeleteTask(index) {
        tasks.splice(index, 1);  
        renderTasks();
    }
    function handleToggleCompleted(index) {
        tasks[index].completed = !tasks[index].completed;

        renderTasks();
    }

  
    function renderTasks() {
        taskList.innerHTML = ''; 
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerText = task.text;
            if (task.completed) {
                li.classList.add('completed');
            }

            li.addEventListener('click', () => handleToggleCompleted(index));

  
            const deleteBtn = document.createElement('button');
            deleteBtn.innerText = 'X';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', (event) => {
                event.stopPropagation(); 
                handleDeleteTask(index);
            });

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }

    addBtn.addEventListener('click', handleAddTask);
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') handleAddTask();
    });
