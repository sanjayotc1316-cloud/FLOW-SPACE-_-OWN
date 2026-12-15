
# Flow Space

<p align="center">
  <strong>Your Personal Productivity Workspace</strong>
</p>

<p align="center">
  A clean, organized, and intuitive workspace designed to help you manage tasks, organize your workflow, and stay focused.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge" alt="Project Status">
  <img src="https://img.shields.io/badge/Frontend-Vanilla%20JavaScript-yellow?style=for-the-badge" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge" alt="Vite">
  <img src="https://img.shields.io/badge/Responsive-Yes-success?style=for-the-badge" alt="Responsive">
</p>

---

## Overview

**Flow Space** is a personal productivity web application designed to bring everyday productivity tools together in one organized workspace.

The project focuses on providing a simple and intuitive experience where users can manage their daily tasks, monitor their progress, and organize their activities without unnecessary complexity.

Instead of overwhelming users with complicated interfaces, Flow Space aims to provide a clean dashboard, structured task management, and a consistent user experience across desktop and mobile devices.

The application is being developed using core web technologies, with a focus on frontend architecture, JavaScript functionality, browser storage, and modular application development.

## Problem Statement

Managing daily responsibilities across multiple activities can become difficult when tasks are scattered, progress is not tracked, and there is no centralized place to organize work.

Many productivity applications also introduce unnecessary complexity, making simple task management feel overwhelming.

Flow Space aims to address this by creating a lightweight, user-friendly productivity workspace that brings essential organizational features together in one place.

## Objectives

- Provide a centralized workspace for everyday productivity.
- Make task creation and management simple and intuitive.
- Help users understand their daily progress.
- Maintain a consistent experience across desktop and mobile devices.
- Use a modular frontend architecture that supports future expansion.
- Provide persistent data storage through browser storage.
- Build a foundation that can accommodate additional productivity modules.

## Features

### Dashboard

The dashboard acts as the main workspace and provides an overview of the user's productivity.

- Overview of task statistics.
- Daily task summary.
- Weekly productivity overview.
- Quick access to task management.
- Organized dashboard cards and navigation.

### My Tasks

A dedicated workspace for managing personal tasks.

- Create and manage tasks.
- Assign task categories.
- Set task priorities.
- Add due dates and descriptions.
- Track task completion status.
- Search tasks.
- Filter tasks by category and priority.
- View all, today's, upcoming, and completed tasks.
- Monitor total, completed, and pending task counts.

### Responsive Interface

- Desktop-friendly sidebar navigation.
- Mobile slide-out navigation panel.
- Responsive page layouts.
- Mobile-friendly task management interface.
- Consistent spacing and typography across devices.

### Smooth Page Transitions

The application uses the browser's View Transition API to create smooth transitions between SPA pages.

- Content-focused page transitions.
- Separate desktop and mobile animation timings.
- Sidebar layering to prevent interference with page transitions.
- Reduced-motion accessibility support.

### Browser-Based Data Persistence

The planned storage architecture uses the browser's localStorage API.

It is intended to support:

- Saving tasks locally.
- Retrieving saved tasks.
- Updating task information.
- Deleting tasks.
- Maintaining task data after page refreshes.

Data will remain stored in the user's browser rather than being synchronized through a remote database.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and semantic markup |
| CSS3 | Styling, layouts, animations, and responsiveness |
| JavaScript (ES6+) | Application logic and interactivity |
| Vite | Development server and build tooling |
| localStorage | Planned client-side data persistence |
| Git | Version control |
| GitHub | Source code hosting and collaboration |
| Figma | UI/UX design and interface planning |

### HTML5
Used to structure application pages, navigation, forms, dashboard components, and task management interfaces.

### CSS3
Used for the visual experience, including:

- Flexbox and CSS Grid.
- Responsive media queries.
- CSS custom properties.
- Transitions and animations.
- Reusable component styling.
- Mobile and desktop layouts.

### JavaScript (ES6+)
Responsible for application behavior, including:

- DOM manipulation.
- Event handling.
- Modular JavaScript.
- Client-side routing.
- Browser History API.
- View Transition API.
- Future localStorage integration.

### Vite
Used as the development environment to serve the application, support JavaScript modules, and generate production builds.

## Application Architecture

Flow Space follows a modular frontend architecture.

Rather than placing all application logic inside a single JavaScript file, responsibilities are separated into different modules.

This makes the application easier to understand, maintain, debug, and extend.

### Single Page Application (SPA)

Flow Space uses client-side routing to navigate between pages without performing a complete browser page reload.

The router is responsible for:

- Detecting the current URL.
- Rendering the appropriate page.
- Updating the browser URL.
- Managing browser Back and Forward navigation.
- Updating active navigation states.
- Triggering page transitions.

The main application shell remains available while the page content is dynamically updated.

### Project Structure

```text
flow-space/
│
├── public/
│   └── favicon.png
│
├── src/
│   ├── css/
│   │   ├── main.css
│   │   ├── variables.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── responsive.css
│   │   ├── tasks.css
│   │   └── transition.css
│   │
│   └── js/
│       ├── main.js
│       ├── router.js
│       │
│       └── modules/
│           ├── dashboard/
│           │   └── dashboard.js
│           │
│           └── tasks/
│               └── taskManager.js
│
├── index.html
├── tasks.html
├── package.json
├── package-lock.json
└── README.md
```

### Important Files

| File | Responsibility |
|---|---|
| `index.html` | Main application entry point and shared layout |
| `main.js` | Initializes the application |
| `router.js` | Handles SPA navigation and page rendering |
| `dashboard.js` | Generates dashboard content |
| `taskManager.js` | Generates task management page content |
| `main.css` | Main stylesheet entry point |
| `variables.css` | Shared design variables |
| `layout.css` | Main application layout and sidebar |
| `components.css` | Reusable UI components |
| `responsive.css` | Responsive layouts |
| `tasks.css` | Task page styling |
| `transition.css` | SPA page transition animations |

*Note: This represents the current project organization. Additional modules and storage services can be added as development progresses.*

## How the SPA Works

The application follows a simple rendering flow:

1. The browser loads `index.html`.
2. `main.js` initializes the application.
3. `router.js` checks the current URL.
4. The router identifies the appropriate page.
5. The corresponding JavaScript module generates the page content.
6. The generated content is inserted into the main content container.
7. Navigation states and breadcrumbs are updated.
8. View Transitions provide a smooth visual change when supported.

This approach keeps the shared application interface consistent while allowing individual pages to have separate rendering logic.

## Design Philosophy

Flow Space follows a minimal and functional design approach.

The goal is to make productivity tools easy to use without sacrificing visual quality.

**Design principles:**

- Minimal and uncluttered interface.
- Clear visual hierarchy.
- Consistent spacing and typography.
- Purposeful use of color.
- Responsive layouts.
- Smooth but subtle animations.
- Reusable design components.

**Primary accent color:** `#E88945`

The orange accent is used to highlight important actions, active states, and selected interface elements.

## Getting Started

Follow these instructions to run Flow Space locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/flow-space.git
```

### 2. Navigate to the Project

```bash
cd flow-space
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Vite will provide a local development URL, usually:

```text
http://localhost:5173/
```

Open the URL in your browser to explore the application.

## Development Workflow

The project follows a modular development workflow.

1. Plan the page structure and functionality.
2. Develop the user interface using HTML and CSS.
3. Implement JavaScript functionality.
4. Integrate the page with the SPA router.
5. Connect the relevant data and storage services.
6. Test functionality across desktop and mobile devices.
7. Review and integrate changes through Git.

## Current Development Status

Flow Space is actively under development.

| Component | Status |
|---|---|
| Main application layout | Completed |
| Dashboard UI | Completed |
| Task management UI | Completed |
| Responsive layout | Implemented |
| Sidebar navigation | Implemented |
| SPA routing | Implemented |
| Browser Back/Forward support | Implemented |
| View Transitions | Implemented |
| Coming Soon navigation states | Implemented |
| Task CRUD functionality | In development |
| localStorage integration | Planned |
| Dashboard statistics integration | Planned |
| Additional productivity modules | Planned |

*Status describes the current development stage and may change as features are implemented.*

## Future Roadmap

Flow Space is designed to grow into a broader personal productivity workspace.

Potential future modules include:

- **Notes:** Create and organize personal notes.
- **Goals:** Define goals and monitor progress.
- **Calendar:** Organize tasks and important dates.
- **Focus Space:** Provide a dedicated environment for focused work.
- **Productivity Analytics:** Visualize task completion and productivity trends.

Additional improvements may include enhanced data management, accessibility, and performance optimizations.

## Contributing

Contributions and suggestions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test your implementation.
5. Commit your changes with a meaningful message.
6. Open a Pull Request.

Example:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

Please keep the existing project structure and coding conventions consistent when contributing.

## Project Goals

Flow Space is also a learning-oriented development project focused on building practical frontend engineering skills.

The project explores:

- Modular JavaScript architecture.
- SPA development without a frontend framework.
- Client-side routing.
- Browser APIs.
- Responsive UI development.
- Reusable CSS architecture.
- Client-side storage.
- Git-based team collaboration.

## License

This project is currently developed as an educational and collaborative project.

A formal open-source license can be added when the repository's distribution terms are decided.

---

<p align="center">
  <strong>FLOW SPACE</strong>
  <br>
  Build. Organize. Focus.
  <br><br>
  Made with care using HTML, CSS and JavaScript.
</p>
