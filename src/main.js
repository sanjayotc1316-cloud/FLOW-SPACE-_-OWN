import { initializeRouter } from './js/router.js';

import {
    renderDashboardSkeleton,
    renderTasksSkeleton
} from './js/modules/skeleton/skeletonLoader.js';
import { applyTheme, updateProfile } from './js/modules/settings/settingsManager.js';

const pageContent = document.getElementById('page-content');

const isTasksPage =
    window.location.pathname === '/tasks' ||
    window.location.pathname === '/tasks/';

if (isTasksPage) {
    pageContent.innerHTML = renderTasksSkeleton();
} else {
    pageContent.innerHTML = renderDashboardSkeleton();
}

document.addEventListener('DOMContentLoaded', function () {

    console.log('Flow Space initialized!');

        applyTheme();
        setTimeout(function(){
            initializeRouter();
        },3000)
        updateProfile();

});