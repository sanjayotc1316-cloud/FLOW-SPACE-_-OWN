export function renderDashboardSkeleton(){

    return `
        <div class="dashboard-content skeleton-loading" aria-hidden="true">

            <!-- WELCOME SECTION -->
            <section class="welcome-section">

                <div class="skeleton-welcome">
                    <div class="skeleton skeleton-label"></div>
                    <div class="skeleton skeleton-title"></div>
                    <div class="skeleton skeleton-subtitle"></div>
                </div>

                <div class="welcome-date-card">
                    <div class="skeleton skeleton-date-icon"></div>

                    <div class="skeleton-date-text">
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-subtitle"></div>
                    </div>
                </div>

            </section>

            <!-- OVERVIEW SECTION -->
            <section class="overview-section">

                <div class="section-heading">
                    <div class="skeleton-heading">
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-subtitle"></div>
                    </div>
                </div>

                <div class="overview-grid">

                    ${Array.from({length: 3}, function(){

                        return `
                            <article class="overview-card">

                                <div class="card-top">
                                    <div class="skeleton skeleton-text"></div>
                                    <div class="skeleton skeleton-icon"></div>
                                </div>

                                <div class="skeleton skeleton-value"></div>
                                <div class="skeleton skeleton-subtitle"></div>

                            </article>
                        `;

                    }).join("")}

                </div>

            </section>

            <!-- TASK PANELS -->
            <section class="task-overview-grid">

                <!-- TODAY'S TASKS -->
                <div class="content-panel">

                    <div class="panel-heading">

                        <div class="skeleton-heading">
                            <div class="skeleton skeleton-text"></div>
                            <div class="skeleton skeleton-subtitle"></div>
                        </div>

                        <div class="skeleton skeleton-link"></div>

                    </div>

                    <div class="task-list">

                        ${Array.from({length: 3}, function(){

                            return `
                                <div class="task-item">

                                    <div class="skeleton skeleton-checkbox"></div>

                                    <div class="skeleton skeleton-badge"></div>

                                    <div class="skeleton-task-details">
                                        <div class="skeleton skeleton-text"></div>
                                        <div class="skeleton skeleton-subtitle"></div>
                                    </div>

                                </div>
                            `;

                        }).join("")}

                    </div>

                </div>

                <!-- UPCOMING TASKS -->
                <div class="content-panel">

                    <div class="panel-heading">

                        <div class="skeleton-heading">
                            <div class="skeleton skeleton-text"></div>
                            <div class="skeleton skeleton-subtitle"></div>
                        </div>

                        <div class="skeleton skeleton-link"></div>

                    </div>

                    <div class="upcoming-list">

                        ${Array.from({length: 3}, function(){

                            return `
                                <div class="upcoming-item">

                                    <div class="skeleton skeleton-upcoming-date"></div>

                                    <div class="skeleton-task-details">
                                        <div class="skeleton skeleton-text"></div>
                                        <div class="skeleton skeleton-subtitle"></div>
                                    </div>

                                    <div class="skeleton skeleton-dot"></div>

                                </div>
                            `;

                        }).join("")}

                    </div>

                </div>

            </section>

        </div>
    `;
}

export function renderTasksSkeleton(){

    return `
        <div class="dashboard-content tasks-content skeleton-loading"
             aria-hidden="true">

            <!-- PAGE HEADING -->
            <section class="tasks-welcome">

                <div class="skeleton-welcome">
                    <div class="skeleton skeleton-label"></div>
                    <div class="skeleton skeleton-title"></div>
                    <div class="skeleton skeleton-subtitle"></div>
                </div>

                <div class="skeleton skeleton-add-button"></div>

            </section>

            <!-- TASK STATISTICS -->
            <section class="task-stats">

                ${Array.from({length: 3}, function(){

                    return `
                        <article class="task-stat-card">

                            <div class="task-stat-top">
                                <div class="skeleton skeleton-text"></div>
                                <div class="skeleton skeleton-icon"></div>
                            </div>

                            <div class="skeleton skeleton-value"></div>
                            <div class="skeleton skeleton-subtitle"></div>

                        </article>
                    `;

                }).join("")}

            </section>

            <!-- CREATE TASK FORM -->
            <section class="content-panel add-task-panel">

                <div class="panel-heading">
                    <div class="skeleton-heading">
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-subtitle"></div>
                    </div>
                </div>

                <div class="task-form">

                    <div class="form-group full-width">
                        <div class="skeleton skeleton-field-label"></div>
                        <div class="skeleton skeleton-input"></div>
                    </div>

                    ${Array.from({length: 4}, function(){

                        return `
                            <div class="form-group">
                                <div class="skeleton skeleton-field-label"></div>
                                <div class="skeleton skeleton-input"></div>
                            </div>
                        `;

                    }).join("")}

                    <div class="form-group full-width">
                        <div class="skeleton skeleton-field-label"></div>
                        <div class="skeleton skeleton-textarea"></div>
                    </div>

                    <div class="form-actions full-width">
                        <div class="skeleton skeleton-form-button"></div>
                        <div class="skeleton skeleton-form-button"></div>
                    </div>

                </div>

            </section>

            <!-- TASK MANAGEMENT -->
            <section class="content-panel task-manager-panel">

                <div class="panel-heading task-manager-heading">
                    <div class="skeleton-heading">
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-subtitle"></div>
                    </div>
                </div>

                <!-- SEARCH AND FILTERS -->
                <div class="task-toolbar">

                    <div class="task-search">
                        <div class="skeleton skeleton-input"></div>
                    </div>

                    <div class="skeleton skeleton-filter"></div>
                    <div class="skeleton skeleton-filter"></div>

                </div>

                <!-- FILTER TABS -->
                <div class="task-filter-tabs">

                    ${Array.from({length: 4}, function(){

                        return `
                            <div class="skeleton skeleton-tab"></div>
                        `;

                    }).join("")}

                </div>

                <!-- TASK LIST -->
                <div class="tasks-list">

                    ${Array.from({length: 3}, function(){

                        return `
                            <article class="managed-task">

                                <div class="skeleton skeleton-checkbox"></div>

                                <div class="managed-task-info">
                                    <div class="skeleton skeleton-text"></div>
                                    <div class="skeleton skeleton-subtitle"></div>
                                    <div class="skeleton skeleton-subtitle"></div>
                                </div>

                                <div class="skeleton skeleton-badge"></div>
                                <div class="skeleton skeleton-badge"></div>
                                <div class="skeleton skeleton-delete"></div>

                            </article>
                        `;

                    }).join("")}

                </div>

            </section>

        </div>
    `;
}