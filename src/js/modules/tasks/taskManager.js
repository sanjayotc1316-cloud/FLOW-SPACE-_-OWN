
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
                    <h2 id="total-tasks">12</h2>
                    <p>Tasks in your workspace</p>
                </article>

                <article class="task-stat-card">
                    <div class="task-stat-top">
                        <span>Completed</span>
                        <span class="task-stat-icon green-stat">✓</span>
                    </div>
                    <h2 id="completed-tasks">07</h2>
                    <p>Successfully completed</p>
                </article>

                <article class="task-stat-card">
                    <div class="task-stat-top">
                        <span>Pending</span>
                        <span class="task-stat-icon yellow-stat">◷</span>
                    </div>
                    <h2 id="pending-tasks">05</h2>
                    <p>Waiting to be completed</p>
                </article>

            </section>

            <!-- ADD TASK FORM -->
            <section class="content-panel add-task-panel">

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
                        >
                    </div>

                    <div class="form-group">
                        <label for="task-category">Category</label>
                        <select id="task-category">
                            <option value="">Select category</option>
                            <option value="College">College</option>
                            <option value="Learning">Learning</option>
                            <option value="Project">Project</option>
                            <option value="Personal">Personal</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="task-priority">Priority</label>
                        <select id="task-priority">
                            <option value="">Select priority</option>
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

                    <span class="task-count-label">12 tasks</span>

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
                        All tasks <span>12</span>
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

                    <article class="managed-task">

                        <div class="managed-task-check completed-check">
                            ✓
                        </div>

                        <div class="managed-task-info">
                            <h3 class="task-done">
                                Review JavaScript concepts
                            </h3>

                            <div class="managed-task-meta">
                                <span>Learning</span>
                                <span>•</span>
                                <span>Due Dec 15</span>
                            </div>
                        </div>

                        <span class="priority-badge high-priority">
                            High
                        </span>

                        <span class="managed-status completed-status">
                            Completed
                        </span>

                        <button
                            class="task-more-button"
                            type="button"
                            aria-label="Task options"
                        >
                            ⋮
                        </button>

                    </article>

                    <article class="managed-task">

                        <div class="managed-task-check"></div>

                        <div class="managed-task-info">
                            <h3>Complete college assignment</h3>

                            <div class="managed-task-meta">
                                <span>College</span>
                                <span>•</span>
                                <span>Due Dec 16</span>
                            </div>
                        </div>

                        <span class="priority-badge medium-priority">
                            Medium
                        </span>

                        <span class="managed-status pending-status">
                            Pending
                        </span>

                        <button
                            class="task-more-button"
                            type="button"
                            aria-label="Task options"
                        >
                            ⋮
                        </button>

                    </article>

                    <article class="managed-task">

                        <div class="managed-task-check"></div>

                        <div class="managed-task-info">
                            <h3>Work on Flow Space</h3>

                            <div class="managed-task-meta">
                                <span>Project</span>
                                <span>•</span>
                                <span>Due Dec 17</span>
                            </div>
                        </div>

                        <span class="priority-badge high-priority">
                            High
                        </span>

                        <span class="managed-status pending-status">
                            Pending
                        </span>

                        <button
                            class="task-more-button"
                            type="button"
                            aria-label="Task options"
                        >
                            ⋮
                        </button>

                    </article>

                    <article class="managed-task">

                        <div class="managed-task-check"></div>

                        <div class="managed-task-info">
                            <h3>Practice Python programming</h3>

                            <div class="managed-task-meta">
                                <span>Learning</span>
                                <span>•</span>
                                <span>Due Dec 19</span>
                            </div>
                        </div>

                        <span class="priority-badge low-priority">
                            Low
                        </span>

                        <span class="managed-status pending-status">
                            Pending
                        </span>

                        <button
                            class="task-more-button"
                            type="button"
                            aria-label="Task options"
                        >
                            ⋮
                        </button>

                    </article>

                </div>

                <!-- EMPTY STATE -->
                <div
                    class="tasks-empty-state"
                    id="tasks-empty-state"
                    hidden
                >
                    <span>✦</span>
                    <h3>No tasks found</h3>
                    <p>Your tasks will appear here.</p>
                </div>

            </section>

        </div>
    `;
}
