import { saveSettings,loadSettings } from "../../storage/settingsStorage";
import flowSpaceLogo from "../../../assets/Favicon.png";
import { exportPDF } from "../../services/pdfExport";


export function renderSettings() {

    let settings = loadSettings("flowSpaceSettings")
    return `
        <div class="dashboard-content settings-content">

            <section class="settings-welcome">
                <span class="welcome-date">YOUR WORKSPACE</span>
                <h1>Settings</h1>
                <p>Manage your workspace preferences.</p>
            </section>

            <div class="settings-sections">

                <!-- 1. GENERAL -->
                <section class="settings-card" id="general-settings">
                    <h2>General</h2>
                    <p>Personalize your workspace.</p>

                    <label for="display-name">Display Name</label>
                    <input type="text"
                        id="display-name"
                        placeholder="Enter your name"
                        value="${settings.displayName}">

                    <button id="save-general">Save Changes</button>
                </section>

                <!-- 2. APPEARANCE -->
                <section class="settings-card" id="appearance-settings">
                    <h2>Appearance</h2>
                    <p>Customize your application theme.</p>

                    <label for="theme-select">Theme</label>
                    <select id="theme-select">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="system">System Default</option>
                    </select>
                </section>

                <!-- 3. NOTIFICATIONS -->
                <section class="settings-card" id="notification-settings">
                    <h2>Notifications</h2>
                    <p>Manage your task reminders.</p>

                    <label>
                        <input type="checkbox" id="enable-notifications">
                        Enable Notifications
                    </label>

                    <label>
                        <input type="checkbox" id="upcoming-reminders">
                        Upcoming Task Reminders
                    </label>

                    <label>
                        <input type="checkbox" id="due-today-reminders">
                        Due Today Alerts
                    </label>

                    <label>
                        <input type="checkbox" id="overdue-reminders">
                        Overdue Alerts
                    </label>
                </section>

                <!-- 4. EXPORT DATA -->
                <section class="settings-card" id="export-settings">
                    <h2>Export Data</h2>
                    <p>Download your complete task report as a PDF.</p>

                    <button id="export-pdf">Export Task Report</button>
                </section>

                <!-- 5. DATA MANAGEMENT -->
                <section class="settings-card" id="data-settings">
                    <h2>Data Management</h2>
                    <p>Manage your locally stored data.</p>

                    <button id="clear-completed">Clear Completed Tasks</button>
                    <button id="delete-all-tasks">Delete All Tasks</button>
                    <button id="reset-settings">Reset Settings</button>
                </section>

                <!-- 6. ABOUT -->
                <section class="settings-card" id="about-settings">
                    <img src="${flowSpaceLogo}"
     alt="Flow Space logo"
     class="about-logo">

                    <h2>Flow Space</h2>
                    <span>Version 1.0.0</span>

                    <p>
                        A personal productivity workspace for
                        managing tasks and staying organized.
                    </p>
                </section>

            </div>
        </div>
    `;
}

export function initializeSettings(){
    let displayName = document.querySelector("#display-name")
    let saveName = document.querySelector("#save-general")
    let themeSelect = document.querySelector("#theme-select")
    
    saveName.addEventListener('click',function(){
        let settings = loadSettings("flowSpaceSettings")
        settings.displayName = displayName.value

        saveSettings("flowSpaceSettings",settings)
        updateProfile();
    })

    let settings = loadSettings("flowSpaceSettings")
    themeSelect.value = settings.theme || "system"

    themeSelect.addEventListener('change',function(){
       settings =  loadSettings("flowSpaceSettings")
       settings.theme = themeSelect.value
       saveSettings("flowSpaceSettings",settings);
       applyTheme();
    })

    let exportPDFbtn = document.getElementById("export-pdf");

        if(exportPDFbtn){
            exportPDFbtn.addEventListener('click',function(){
                exportPDF();
            })
        }
    }

export function updateProfile() {
    let settings = loadSettings("flowSpaceSettings")

    let name = settings.displayName.trim() || "Student"
    let initial = name.charAt(0).toUpperCase()

    document.querySelector("#sidebar-name").textContent = name
    document.querySelector("#sidebar-avatar").textContent = initial
    document.querySelector("#topbar-avatar").textContent = initial
}

export function applyTheme(){
    let settings = loadSettings("flowSpaceSettings")
    let theme = settings.theme || "system"

    if(theme === "system"){
        let systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches

        theme = systemDark ? "dark" : "light"
    }
    document.documentElement.setAttribute("data-theme",theme)
}

