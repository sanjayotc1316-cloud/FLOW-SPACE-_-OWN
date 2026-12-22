import { tasks } from "../tasks/taskManager";

export function updateDashboardCount(){
    let totalCount = tasks.length;
    document.querySelector("#dashboard-total").textContent = totalCount;

    let completedCount = tasks.filter(function(task){
        return task.status === "Completed"
    }).length
    document.querySelector("#dashboard-completed").textContent = completedCount

    let pendingCount = tasks.filter(function(task){
        return task.status === "Pending"
    }).length
    document.querySelector("#dashboard-pending").textContent = pendingCount
}

export function renderTodayTasks(){

    let todayList = document.querySelector("#dashboard-today-list")

    let currentDate = new Date;
    let year = currentDate.getFullYear();
    let month = (currentDate.getMonth() + 1).toString().padStart(2,"0");
    let day = (currentDate.getDate()).toString().padStart(2,"0");

    let todayDate = `${year}-${month}-${day}`;

    let todayTasks = tasks.filter(function(task){
        return task.dueDate === todayDate;
    })

    todayList.innerHTML = "";

    if(todayTasks.length === 0){
        
       todayList.innerHTML = `
    <div class="dashboard-empty-state">
        <strong>No tasks for today</strong>
        <p>You have no tasks scheduled for today.</p>
    </div>
        `;
        return;
    }

    todayTasks.forEach(function(task){

        let isCompleted = task.status === "Completed";

        let taskHTML = `
                        <div class="task-item">
                            <span class="task-checkbox managed-task-check ${isCompleted ? 'completed-check' : ''} "data-id="${task.id}">
                                ${isCompleted ? '✓' : ''}
                            </span>
                            <span class="task-status ${isCompleted ? 'status-completed' : 'status-pending'}">
                                ${isCompleted ? 'Done' : 'Pending'}
                            </span>
                            <div class="task-details">
                                <strong>${task.title}</strong>
                                <span>${task.category} · ${task.priority} priority</span>
                            </div>

                        </div>
`;

    todayList.innerHTML += taskHTML;
    })

    todayList.onclick = function(event){
        let checkBox = event.target.closest('.task-checkbox')

        if(checkBox === null){
            return;
        }
        let taskId = checkBox.dataset.id;

        let selectedTask = tasks.find(function(task){
            return task.id === taskId;
        });

        if(!selectedTask){
            return;
        }
        else{
            selectedTask.status = selectedTask.status === "Completed" ?
            "Pending":
            "Completed";

            renderTodayTasks();
            updateDashboardCount();
        }
    };
 

}


export function renderDashboard() {
    return `
        <div class="dashboard-content">

            <!-- WELCOME SECTION -->
            <section class="welcome-section">

                <div>
                    <span class="welcome-date">YOUR PERSONAL WORKSPACE</span>
                    <h1>Good morning! <span>👋</span></h1>
                    <p>Let's make today productive.</p>
                </div>

                <div class="welcome-date-card">
                    <span class="date-icon">
                        <svg viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1.8">
                            <rect x="3" y="5" width="18" height="16" rx="2"/>
                            <path d="M16 3v4M8 3v4M3 10h18"/>
                        </svg>
                    </span>
                    <div>
                        <strong>Stay focused</strong>
                        <span>One task at a time.</span>
                    </div>
                </div>

            </section>

            <!-- OVERVIEW CARDS -->
            <section class="overview-section">

                <div class="section-heading">
                    <div>
                        <h2>Overview</h2>
                        <p>Here's a snapshot of your workspace.</p>
                    </div>
                </div>

                <div class="overview-grid">

                    <article class="overview-card">

                        <div class="card-top">
                            <span class="card-label">Total Tasks</span>
                            <span class="card-icon orange-icon">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8">
                                    <rect x="4" y="3" width="16" height="18" rx="3"/>
                                    <path d="M8 8h8M8 12h8M8 16h4"/>
                                </svg>
                            </span>
                        </div>

                        <h3 class="card-value" id="dashboard-total">0</h3>
                        <p class="card-description">Tasks in your workspace</p>

                    </article>

                    <article class="overview-card">

                        <div class="card-top">
                            <span class="card-label">Completed</span>
                            <span class="card-icon success-icon">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8">
                                    <circle cx="12" cy="12" r="9"/>
                                    <path d="m8 12 3 3 5-6"/>
                                </svg>
                            </span>
                        </div>

                        <h3 class="card-value" id="dashboard-completed">0</h3>
                        <p class="card-description">Tasks successfully completed</p>

                    </article>

                    <article class="overview-card">

                        <div class="card-top">
                            <span class="card-label">Pending</span>
                            <span class="card-icon pending-icon">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8">
                                    <circle cx="12" cy="12" r="9"/>
                                    <path d="M12 7v5l3 2"/>
                                </svg>
                            </span>
                        </div>

                        <h3 class="card-value" id="dashboard-pending">0</h3>
                        <p class="card-description">Tasks waiting to be done</p>

                    </article>

                </div>

            </section>

            <!-- TASK SECTIONS -->
            <section class="task-overview-grid">

                <!-- TODAY'S TASKS -->
                <div class="content-panel">

                    <div class="panel-heading">
                        <div>
                            <h2>Today's Tasks</h2>
                            <p>Keep moving forward.</p>
                        </div>

                        <a href="/tasks" class="text-link">View all →</a>
                    </div>

                    <div class="task-list" id="dashboard-today-list">

                    </div>

                </div>

                <!-- UPCOMING TASKS -->
                <div class="content-panel">

                    <div class="panel-heading">
                        <div>
                            <h2>Upcoming Tasks</h2>
                            <p>What's coming next?</p>
                        </div>

                        <a href="/tasks" class="text-link">View all →</a>
                    </div>

                    <div class="upcoming-list">

                        <div class="upcoming-item">
                            <div class="upcoming-date">
                                <strong>15</strong>
                                <span>DEC</span>
                            </div>
                            <div class="upcoming-details">
                                <strong>Mathematics assignment</strong>
                                <span>College work</span>
                            </div>
                            <span class="priority-dot priority-high"></span>
                        </div>

                        <div class="upcoming-item">
                            <div class="upcoming-date">
                                <strong>17</strong>
                                <span>DEC</span>
                            </div>
                            <div class="upcoming-details">
                                <strong>Project review</strong>
                                <span>Flow Space</span>
                            </div>
                            <span class="priority-dot priority-medium"></span>
                        </div>

                        <div class="upcoming-item">
                            <div class="upcoming-date">
                                <strong>19</strong>
                                <span>DEC</span>
                            </div>
                            <div class="upcoming-details">
                                <strong>Complete assignment</strong>
                                <span>Personal</span>
                            </div>
                            <span class="priority-dot priority-low"></span>
                        </div>

                    </div>

                </div>

            </section>

            <!-- WEEKLY PROGRESS -->
            <section class="content-panel weekly-panel">

                <div class="panel-heading">
                    <div>
                        <h2>Weekly Progress</h2>
                        <p>Your task completion overview.</p>
                    </div>

                    <span class="weekly-period">This week</span>
                </div>

                <div class="progress-content">

                    <div class="progress-summary">
                        <h3>70<span>%</span></h3>
                        <p>Tasks completed this week</p>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"></div>
                    </div>

                </div>

            </section>

        </div>
    `;
}
