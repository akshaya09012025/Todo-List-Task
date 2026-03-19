// To-Do List Application using DOM Manipulation
class TodoList {
    constructor() {
        // DOM Elements
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.clearCompleted = document.getElementById('clearCompleted');
        this.totalCount = document.getElementById('totalCount');
        this.completedCount = document.getElementById('completedCount');

        // State
        this.tasks = [];
        this.currentFilter = 'all';

        // Initialize
        this.init();
    }

    init() {
        // Load tasks from localStorage
        this.loadTasks();

        // Event Listeners
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        this.clearCompleted.addEventListener('click', () => this.deleteCompleted());

        // Initial render
        this.render();
    }

    addTask() {
        const taskText = this.taskInput.value.trim();

        // Validation
        if (taskText === '') {
            this.taskInput.focus();
            return;
        }

        // Create task object
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        // Add to array
        this.tasks.push(task);

        // Clear input
        this.taskInput.value = '';
        this.taskInput.focus();

        // Save and render
        this.saveTasks();
        this.render();
    }

    deleteTask(id) {
        // Find task index
        const index = this.tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            this.saveTasks();
            this.render();
        }
    }

    toggleTask(id) {
        // Find and toggle task
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    deleteCompleted() {
        // Filter out completed tasks
        this.tasks = this.tasks.filter(task => !task.completed);
        this.saveTasks();
        this.render();
    }

    setFilter(filter) {
        this.currentFilter = filter;

        // Update active button (DOM Manipulation)
        this.filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        this.render();
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'active':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }

    updateCounters() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;

        // DOM Manipulation - Update counter display
        this.totalCount.textContent = total;
        this.completedCount.textContent = completed;

        // Disable clear button if no completed tasks
        this.clearCompleted.disabled = completed === 0;
    }

    render() {
        // Clear task list
        this.taskList.innerHTML = '';

        // Get filtered tasks
        const filteredTasks = this.getFilteredTasks();

        // If no tasks
        if (filteredTasks.length === 0) {
            const emptyMessage = document.createElement('li');
            emptyMessage.className = 'empty-state';
            emptyMessage.textContent = this.currentFilter === 'all' 
                ? 'No tasks yet. Add one to get started!' 
                : `No ${this.currentFilter} tasks.`;
            this.taskList.appendChild(emptyMessage);
        } else {
            // Create task elements
            filteredTasks.forEach(task => {
                const taskItem = document.createElement('li');
                taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;

                // Checkbox
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.addEventListener('change', () => this.toggleTask(task.id));

                // Task text
                const taskText = document.createElement('span');
                taskText.className = 'task-text';
                taskText.textContent = task.text;

                // Delete button
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.addEventListener('click', () => this.deleteTask(task.id));

                // Append elements
                taskItem.appendChild(checkbox);
                taskItem.appendChild(taskText);
                taskItem.appendChild(deleteBtn);

                // Add to list
                this.taskList.appendChild(taskItem);
            });
        }

        // Update counters
        this.updateCounters();
    }

    saveTasks() {
        // Save to localStorage
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        // Load from localStorage
        const saved = localStorage.getItem('tasks');
        if (saved) {
            this.tasks = JSON.parse(saved);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoList();
});
