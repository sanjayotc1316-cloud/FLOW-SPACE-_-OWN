import { saveTasks } from "../../storage/taskStorage";
import { loadTasks } from "../../storage/taskStorage";


export let tasks = loadTasks()
let selectedTab = "all";
export function syncTasks(){
    tasks = loadTasks();
}


export function renderTasks() {
    return `
        <div class="dashboard-content tasks-content">

            <!-- PAGE HEADING -->
            <section class="tasks-welcome">

                <div>
                    <span class="welcome-date">YOUR WORKSPACE</span>
                    <h1>My Tasks</h1>
                    <p>Organize your work. Focus on what matters.</p>
                </div>

                <button class="add-task-button" type="button">
                    <span>+</span> Add new task
                </button>

            </section>

            <!-- TASK STATISTICS -->
            <section class="task-stats">

                <article class="task-stat-card">
                    <div class="task-stat-top">
                        <span>Total Tasks</span>
                        <span class="task-stat-icon orange-stat">▤</span>
                    </div>
                    <h2 id="total-tasks">0</h2>
                    <p>Tasks in your workspace</p>
                </article>

                <article class="task-stat-card">
                    <div class="task-stat-top">
                        <span>Completed</span>
                        <span class="task-stat-icon green-stat">✓</span>
                    </div>
                    <h2 id="completed-tasks">0</h2>
                    <p>Successfully completed</p>
                </article>

                <article class="task-stat-card">
                    <div class="task-stat-top">
                        <span>Pending</span>
                        <span class="task-stat-icon yellow-stat">◷</span>
                    </div>
                    <h2 id="pending-tasks">0</h2>
                    <p>Waiting to be completed</p>
                </article>

            </section>

            <!-- ADD TASK FORM -->
            <section class="content-panel add-task-panel" id="add-task-section">

                <div class="panel-heading">
                    <div>
                        <h2>Create a task</h2>
                        <p>Add something you want to accomplish.</p>
                    </div>
                </div>

                <form id="task-form" class="task-form">

                    <div class="form-group full-width">
                        <label for="task-title">Task name</label>
                        <input
                            type="text"
                            id="task-title"
                            placeholder="What needs to be done?"
                        required>
                    </div>

                    <div class="form-group">
                        <label for="task-category">Category</label>
                        <select id="task-category" required>
                            <option value="" disabled selected>Select category</option>
                            <option value="College">College</option>
                            <option value="Learning">Learning</option>
                            <option value="Project">Project</option>
                            <option value="Personal">Personal</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="task-priority">Priority</label>
                        <select id="task-priority" required>
                            <option value="" disabled selected>Select priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="task-due-date">Due date</label>
                        <input type="date" id="task-due-date">
                    </div>

                    <div class="form-group">
                        <label for="task-status">Status</label>
                        <select id="task-status">
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    <div class="form-group full-width">
                        <label for="task-description">Description</label>
                        <textarea
                            id="task-description"
                            rows="3"
                            placeholder="Add some details about this task..."
                        ></textarea>
                    </div>

                    <div class="form-actions full-width">
                        <button type="reset" class="cancel-task-button">
                            Clear
                        </button>

                        <button type="submit" class="save-task-button">
                            Save task
                        </button>
                    </div>

                </form>

            </section>

            <!-- TASK MANAGEMENT -->
            <section class="content-panel task-manager-panel">

                <div class="panel-heading task-manager-heading">

                    <div>
                        <h2>All tasks</h2>
                        <p>Manage and track your daily activities.</p>
                    </div>

                </div>

                <!-- SEARCH -->
                <div class="task-toolbar">

                    <div class="task-search">
                        <svg viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="1.8">
                            <circle cx="11" cy="11" r="7"/>
                            <path d="m16 16 4 4"/>
                        </svg>

                        <input
                            type="search"
                            id="task-search"
                            placeholder="Search your tasks..."
                        >
                    </div>

                    <select id="category-filter"
                            aria-label="Filter by category">
                        <option value="all">All categories</option>
                        <option value="College">College</option>
                        <option value="Learning">Learning</option>
                        <option value="Project">Project</option>
                        <option value="Personal">Personal</option>
                        <option value="Other">Other</option>
                    </select>

                    <select id="priority-filter"
                            aria-label="Filter by priority">
                        <option value="all">All priorities</option>
                        <option value="High">High priority</option>
                        <option value="Medium">Medium priority</option>
                        <option value="Low">Low priority</option>
                    </select>

                </div>

                <!-- TASK FILTERS -->
                <div class="task-filter-tabs">

                    <button
                        class="task-filter active"
                        type="button"
                        data-filter="all"
                    >
                        All tasks <span id="all-tasks-count">12</span>
                    </button>

                    <button
                        class="task-filter"
                        type="button"
                        data-filter="today"
                    >
                        Today
                    </button>

                    <button
                        class="task-filter"
                        type="button"
                        data-filter="upcoming"
                    >
                        Upcoming
                    </button>

                    <button
                        class="task-filter"
                        type="button"
                        data-filter="completed"
                    >
                        Completed
                    </button>

                </div>

                <!-- TASK LIST -->
                <div class="tasks-list" id="tasks-list">
                </div>

                <!-- EMPTY STATE -->
                <div
                    class="tasks-empty-state"
                    id="tasks-empty-state"
                    hidden
                >
                    <span></span>
                    <h3>No tasks found</h3>
                    <p>Your tasks will appear here.</p>
                </div>

            </section>

        </div>
    `;
}


export function taskInitial(){

    const todayTab = document.querySelector('[data-filter = "today"]');
    const upcomingTab = document.querySelector('[data-filter = "upcoming"]');
    const completedTab = document.querySelector('[data-filter = "completed"]');
    const allTab = document.querySelector('[data-filter = "all"]')

    // Tab filter

    allTab.addEventListener('click',function(){
        selectedTab = "all";
        renderTasksList();
    })

    todayTab.addEventListener('click',function(){
        selectedTab = "today";
        renderTasksList();
    })

    upcomingTab.addEventListener('click',function(){
        selectedTab = "upcoming"
        renderTasksList();
    })

    completedTab.addEventListener('click',function(){
        selectedTab = "completed"
        renderTasksList();
    })

    let taskForm = document.querySelector("#task-form");

    let priorityFilter = document.querySelector("#priority-filter")
    priorityFilter.addEventListener('change',function(){
        renderTasksList();
    })

    let categoryFilter = document.querySelector("#category-filter")
    categoryFilter.addEventListener('change',function(){
        renderTasksList();
    })

    let searchFilter = document.querySelector("#task-search")
    searchFilter.addEventListener('input',function(){
        renderTasksList();
    })

    let addTaskButton = document.querySelector(".add-task-button");
    addTaskButton.addEventListener('click',function(){
        document.querySelector("#add-task-section").scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    })

    taskForm.addEventListener('submit', function(event){
        event.preventDefault();

        const title = document.querySelector("#task-title").value.trim()
        if(title === ""){
             alert("Enter a valid task name.");
            return;
        }
        const category = document.querySelector("#task-category").value
        const priority = document.querySelector("#task-priority").value
        const dueDate = document.querySelector("#task-due-date").value
        const status = document.querySelector("#task-status").value
        const description = document.querySelector("#task-description").value

        const Tasks = {
            id: crypto.randomUUID(),
            title: title,
            category: category,
            priority: priority,
            dueDate: dueDate,
            status: status,
            description: description
        }

        tasks.push(Tasks);
        saveTasks(tasks);
        taskForm.reset();
        renderTasksList();
        
    })
    renderTasksList();
    handleTaskCompletion();
    handleTaskDeletion();
}

function renderTasksList(){

    let currentDate = new Date();
    let year = currentDate.getFullYear();
    let month = (currentDate.getMonth() + 1).toString().padStart(2,"0");
    let day = (currentDate.getDate()).toString().padStart(2,"0");
    let today = `${year}-${month}-${day}`;

    let tasksList = document.querySelector("#tasks-list")

    tasksList.innerHTML = "";
    let selectedPriority = document.querySelector("#priority-filter").value

    let selectedCategory = document.querySelector("#category-filter").value

    let searchValue = document.querySelector("#task-search").value

    let emptyState = document.getElementById("tasks-empty-state")

    let filteredTasks = tasks.filter(function(task){
        if(selectedPriority === "all"){
            return true;
        }
        return task.priority === selectedPriority;
    })

    filteredTasks = filteredTasks.filter(function(task){
        if(selectedCategory === "all"){
            return true;
        }
        return task.category === selectedCategory;
    })

    filteredTasks = filteredTasks.filter(function(task){
        let title = task.title.toLowerCase();

        let description = task.description.toLowerCase();

        return title.includes(searchValue.toLowerCase()) || description.includes(searchValue.toLowerCase());
    })

    let tabs = document.querySelectorAll('.task-filter')

    tabs.forEach(function(tab){
        tab.classList.remove('active');

        if(tab.dataset.filter === selectedTab){
            tab.classList.add('active');
        }
    })

    filteredTasks = filteredTasks.filter(function(task){
        if(selectedTab === "completed"){
            return task.status === "Completed"
        }
        else if(selectedTab === "today"){
            return task.dueDate === today;
        }
        else if(selectedTab === "upcoming"){
            return task.dueDate > today && task.status !== "Completed";
        }
        return true;
    })

    filteredTasks.forEach(function(task){
        let taskPriority = "";
        let taskStatus = "";

        if(task.priority === "High"){
            taskPriority = "high-priority"
        }
        else if(task.priority === "Medium"){
            taskPriority = "medium-priority"
        }
        else if(task.priority === "Low"){
            taskPriority = "low-priority";
        }


        if(task.status === "Pending"){
            taskStatus = "pending-status"
        }
        else if(task.status === "Completed"){
            taskStatus = "completed-status"
        }

        let checkBox = "";
        if(task.status === "Completed"){
            checkBox = "completed-check"
        }


        const taskHTML = `
    <article class="managed-task">

        <div class="managed-task-check ${checkBox}" data-id="${task.id}">
            ${task.status === "Completed" ? "✓" : ""}
        </div>

        <div class="managed-task-info">
            <h3>${task.title}</h3>

            <p class="managed-task-description">
                ${task.description}
            </p>

            <div class="managed-task-meta">
                <span>${task.category}</span>
                <span>•</span>
                <span>Due ${task.dueDate}</span>
            </div>
        </div>

        <span class="priority-badge ${taskPriority}">
            ${task.priority}
        </span>

        <span class="managed-status ${taskStatus}">
            ${task.status}
        </span>

        <button class="task-delete-button" 
            type="button" 
            data-id="${task.id}"
            aria-label="Delete task">
    <svg 
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D9534F"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
    >
        <path d="M3 6h18"/>
        <path d="M8 6V4h8v2"/>
        <path d="M19 6l-1 14H6L5 6"/>
        <path d="M10 11v5M14 11v5"/>
    </svg>
        </button>

    </article>
`;

     tasksList.innerHTML += taskHTML;
    })

    if(tasksList.children.length === 0){
        emptyState.hidden = false;
    }
    else if(tasksList.children.length !== 0){
        emptyState.hidden = true;
    }

    updateCount();
}

function handleTaskCompletion(){
    let parentCheckBox = document.querySelector("#tasks-list")

    parentCheckBox.addEventListener('click', function(event){
        let clickedCheckBox = event.target.closest('.managed-task-check')

        if(clickedCheckBox !== null){
            let taskId = clickedCheckBox.dataset.id;

            let selectedTask = tasks.find(function(task){
                return task.id === taskId
            })

            if(selectedTask.status === "Pending"){
                selectedTask.status = "Completed"
                saveTasks(tasks);
                renderTasksList();
            }
            else if(selectedTask.status === "Completed"){
                selectedTask.status = "Pending"
                saveTasks(tasks);
                renderTasksList();
            }
        }
    })
}

function handleTaskDeletion(){
    let tasksList = document.querySelector("#tasks-list")

    tasksList.addEventListener('click',function(event){
        let selectedDelete = event.target.closest('.task-delete-button')

        if(selectedDelete !== null){
            let delId = selectedDelete.dataset.id;

            tasks = tasks.filter(function(task){
            return task.id !== delId;
        })
            saveTasks(tasks);
            renderTasksList();
        }
        
    })
}

function updateCount(){
    let totalTaskCount = tasks.length;
    document.querySelector("#total-tasks").textContent = totalTaskCount
    document.querySelector("#all-tasks-count").textContent = totalTaskCount

    let completedCount = tasks.filter(function(task){
        return task.status === "Completed"
    }).length;
    document.querySelector("#completed-tasks").textContent = completedCount

    let pendingCount = tasks.filter(function(task){
        return task.status === "Pending"
    }).length;
    document.querySelector("#pending-tasks").textContent = pendingCount
}