# Kanban Task Board

Mid-semester project for the Web Application Development course.

## Project purpose

Kanban Task Board is a web application for organizing tasks and tracking their progress.

Tasks are organized into three columns: Todo, In Progress and Done. The application can be used to manage personal, academic or work-related activities.

## Main features

- Create, edit and delete tasks.
- Move tasks between the three columns.
- Set descriptions, priorities, tags and due dates.
- View individual task details.
- Search tasks by title or description.
- Filter tasks by priority and tag.
- Reset selected filters.
- Save tasks and filters in localStorage.
- Display task counts and completion percentages.
- View statistics on the Overview page.
- Use the application on desktop and mobile devices.
- Navigate using the keyboard.

## Technologies

- React
- Vite
- JavaScript
- Material UI
- React Router
- localStorage
- Oxlint

## Installation

Clone the repository:

```bash
git clone https://github.com/PCraciun131313/kanban-task-board.git
cd kanban-task-board
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address displayed in the terminal.

On Windows, npm.cmd can be used instead of npm if PowerShell blocks npm scripts.

## Available scripts

- `npm run dev` - Start the development server.
- `npm run lint` - Check the source code.
- `npm run build` - Create the production build.
- `npm run preview` - Preview the production build.

## Application routes

| Route | Description |
| --- | --- |
| `/` | Kanban board |
| `/tasks/:id` | Individual task details |
| `/overview` | Task statistics and completion progress |
| `*` | Page not found |

## Application structure

- `src/components/` - Reusable interface components.
- `src/pages/` - Application pages.
- `src/hooks/` - Custom Hook for localStorage.
- `src/reducers/` - Task state management.
- `src/App.jsx` - Shared state and application routes.
- `src/theme.js` - Material UI theme.
- `docs/plan.md` - Initial project plan and development evidence.
- `docs/screenshots/` - Desktop and mobile screenshots.

## State management

The application uses useReducer to manage task creation, editing, deletion and movement.

The task form and other interface elements use React state.

The custom useLocalStorage Hook manages filter persistence. Tasks and filters are saved in localStorage when changes are made.

Statistics are calculated from the current task list.

## Data source

The application uses the browser's localStorage.

Tasks are saved using the `kanban-tasks` key.

Filters are saved using the `kanban-filters` key.

The application starts with an empty board when no saved data is available. No external API or database is required.

Error messages are displayed if saved data cannot be loaded or stored.

## Interface

The interface uses a custom dark Material UI theme with teal accents.

Each Kanban column has a different accent color. Task priorities are displayed using colored chips with text labels.

The layout adapts to desktop and mobile screen sizes.

## Testing

The application was manually tested on desktop and mobile screen sizes.

Task operations, search, filters, form validation, navigation and localStorage persistence were tested.

Oxlint completed with 0 warnings and 0 errors.

The production build completed successfully.

## Known limitations

- Data is stored locally in the current browser.
- There is no account system or cloud synchronization.
- Tasks are moved using buttons instead of drag-and-drop.
- Tasks move between adjacent columns.
- The application uses a single dark theme.
- Vite reports a bundle size warning, but the build completes successfully.

## Project planning

The initial project plan, development decisions, testing results and final screenshots are available in [docs/plan.md](docs/plan.md).