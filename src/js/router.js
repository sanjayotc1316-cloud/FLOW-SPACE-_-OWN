
import { renderDashboard } from './modules/dashboard/dashboard.js';
import { updateDashboardCount } from './modules/dashboard/dashboard.js';
import { renderTasks } from './modules/tasks/taskManager.js';
import { taskInitial } from './modules/tasks/taskManager.js';
import { renderTodayTasks } from './modules/dashboard/dashboard.js';
import { renderUpcomingTasks } from './modules/dashboard/dashboard.js';
import { renderDashboardSkeleton,renderTasksSkeleton } from './modules/skeleton/skeletonLoader.js';

function renderPage(path) {

    const pageContent = document.getElementById('page-content');
    const breadcrumb = document.querySelector('.breadcrumb strong');

    if (!pageContent) {
        console.error('Page content container not found!');
        return;
    }

    const isTasksPage = path === '/tasks' || path === '/tasks/';

    // Render the correct page
    // Display the skeleton
pageContent.setAttribute("aria-busy", "true");

if (isTasksPage) {
    pageContent.innerHTML = renderTasksSkeleton();
} else {
    pageContent.innerHTML = renderDashboardSkeleton();
}

// Render the actual page
if (isTasksPage) {
    pageContent.innerHTML = renderTasks();
    taskInitial();
} else {
    pageContent.innerHTML = renderDashboard();
    updateDashboardCount();
    renderTodayTasks();
    renderUpcomingTasks();
}

pageContent.setAttribute("aria-busy", "false");

    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.textContent = isTasksPage ? 'My Tasks' : 'Dashboard';
    }

    // Update desktop sidebar navigation
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(function (link) {

        const linkPath = new URL(link.href).pathname;

        link.classList.toggle(
            'active',
            isTasksPage
                ? linkPath === '/tasks'
                : linkPath === '/'
        );

    });

    // Update mobile navigation
    document.querySelectorAll('.mobile-navigation .mobile-nav-link').forEach(function (link) {

        const linkPath = new URL(link.href).pathname;

        link.classList.toggle(
            'active',
            isTasksPage
                ? linkPath === '/tasks'
                : linkPath === '/'
        );

    });

}



export function navigateTo(path) {

    if (document.startViewTransition) {

        document.startViewTransition(function () {
            renderPage(path);
        });

    } else {

        renderPage(path);

    }

}


export function initializeRouter() {

    // Render the initial page
    renderPage(window.location.pathname);

    // Handle internal navigation
    document.addEventListener('click', function (event) {

        const link = event.target.closest('a');

        if (!link) return;

        const url = new URL(link.href);

        // Ignore external links
        if (url.origin !== window.location.origin) return;

        // Ignore links that open in another tab or download files
        if (link.target || link.hasAttribute('download')) return;

        // Only handle supported routes
        if (!['/', '/index.html', '/tasks', '/tasks/'].includes(url.pathname)) {
            return;
        }

        event.preventDefault();

        const path = url.pathname === '/index.html' ? '/' : url.pathname;

        if (window.location.pathname === path) return;

        window.history.pushState({}, '', path);

        navigateTo(path);

    });

    // Handle browser Back and Forward
    window.addEventListener('popstate', function () {
        navigateTo(window.location.pathname);
    });

}
