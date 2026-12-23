import {
    renderDashboard,
    updateDashboardCount,
    renderTodayTasks,
    renderUpcomingTasks
} from './modules/dashboard/dashboard.js';

import {
    renderTasks,
    taskInitial
} from './modules/tasks/taskManager.js';

import { renderSettings,initializeSettings } from './modules/settings/settingsManager.js';

import {
    renderDashboardSkeleton,
    renderTasksSkeleton
} from './modules/skeleton/skeletonLoader.js';


function renderPage(path) {

    const pageContent = document.getElementById('page-content');
    const breadcrumb = document.querySelector('.breadcrumb strong');

    if (!pageContent) {
        console.error('Page content container not found!');
        return;
    }

    const isTasksPage = path === '/tasks' || path === '/tasks/';
    const isSettingsPage = path === '/settings' || path === '/settings/';

    pageContent.setAttribute('aria-busy', 'true');

    // Render the appropriate page
    if (isSettingsPage) {

        pageContent.innerHTML = renderSettings();
        initializeSettings();

    } else if (isTasksPage) {

        pageContent.innerHTML = renderTasks();
        taskInitial();

    } else {

        pageContent.innerHTML = renderDashboard();
        updateDashboardCount();
        renderTodayTasks();
        renderUpcomingTasks();

    }

    pageContent.setAttribute('aria-busy', 'false');

    // Determine the active route
    let activePath = '/';
    let pageTitle = 'Dashboard';

    if (isTasksPage) {
        activePath = '/tasks';
        pageTitle = 'My Tasks';
    }

    if (isSettingsPage) {
        activePath = '/settings';
        pageTitle = 'Settings';
    }

    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.textContent = pageTitle;
    }

    // Update desktop navigation
    document.querySelectorAll('.sidebar .nav-link').forEach(function (link) {

        const linkPath = new URL(link.href).pathname;

        link.classList.toggle('active', linkPath === activePath);

    });

    // Update mobile navigation
    document.querySelectorAll('.mobile-navigation .mobile-nav-link').forEach(function (link) {

        const linkPath = new URL(link.href).pathname;

        link.classList.toggle('active', linkPath === activePath);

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

    renderPage(window.location.pathname);

    document.addEventListener('click', function (event) {

        const link = event.target.closest('a');

        if (!link) return;

        const url = new URL(link.href);

        if (url.origin !== window.location.origin) return;

        if (link.target || link.hasAttribute('download')) return;

        if (![
            '/',
            '/index.html',
            '/tasks',
            '/tasks/',
            '/settings',
            '/settings/'
        ].includes(url.pathname)) {
            return;
        }

        event.preventDefault();

        const path = url.pathname === '/index.html' ? '/' : url.pathname;

        if (window.location.pathname === path) return;

        window.history.pushState({}, '', path);

        navigateTo(path);

    });

    window.addEventListener('popstate', function () {
        navigateTo(window.location.pathname);
    });

}