## Changes during development

- Added TaskStatistics as a reusable component for the Board and Overview pages.
- Added a confirmation dialog before deleting tasks.
- Added notifications for task operations.
- Added a custom favicon and browser title.
- Changed localStorage saving from useEffect to event handlers to improve error handling and remove lint warnings.
- Removed unused files from the initial Vite project.
- Kept task movement between adjacent columns using buttons.
- Drag-and-drop was not implemented because it was optional.

## Completion evidence

The required Kanban features were implemented according to the initial plan.

The final application includes four routes, reusable components, controlled forms, useReducer, a custom Hook, localStorage persistence and a responsive Material UI interface.

The final result follows the original interface sketch, including the three Kanban columns, navigation, filters and progress statistics.

Additional improvements include confirmation dialogs, notifications and a dedicated statistics component.

## Testing results

- Task creation, editing, deletion and movement tested.
- Search and combined filters tested.
- Required title validation tested.
- Task and filter persistence tested after refresh.
- Empty board and empty search results tested.
- Invalid task IDs and unknown routes tested.
- Desktop and mobile layouts tested.
- Mobile widths of 320px and 390px tested.
- Keyboard navigation tested using Tab and Enter.
- Invalid localStorage data handling tested during development.
- Oxlint completed with 0 warnings and 0 errors.
- Production build completed successfully.

Vite reports a bundle size warning, but the production build completes successfully.

## Final screenshots

### Board - Desktop

![Desktop board](screenshots/board-desktop.png)

### Overview - Desktop

![Desktop overview](screenshots/overview-desktop.png)

### Task details

![Task details](screenshots/task-details.png)

### Board - Mobile

![Mobile board](screenshots/board-mobile.png)

### Overview - Mobile

![Mobile overview](screenshots/overview-mobile.png)