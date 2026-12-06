# Kanban Task Board

## Initial idea

- Purpose: Organize tasks and track their progress.
- Intended users: Students, employees and people who need to manage daily tasks.
- Reason for choosing this idea: A Kanban board is a simple and useful way to organize daily tasks and track progress.

## Scope

Required features:
- Todo, In Progress and Done columns
- Add, edit, delete and move tasks
- Task details
- Task titles and descriptions
- Priorities, tags and due dates
- Search by text
- Filter by priority and tag
- Save tasks and filters locally
- Task counts and completion progress

Optional features:
- Drag-and-drop

Excluded features:
- Authentication
- Backend
- External API
- Payments
- Chat

## User journey

- Open the board
- Create a task
- View task details
- Edit the task
- Move the task between columns using buttons
- Mark the task as done
- Search and filter tasks
- Check the progress on the Overview page

## Application structure

Routes:
- `/` - Board
- `/tasks/:id` - Task Details
- `/overview` - Overview
- `*` - Not Found

Components:
- Navbar - navigation
- BoardColumn - display tasks by status
- TaskCard - display a task
- TaskForm - add and edit tasks
- TaskFilters - search and filter tasks

State management:
- useState for forms
- useReducer for task management
- useEffect for saving tasks locally
- useLocalStorage as a custom Hook for filters
- Shared task state in App
- Props for passing data between components

Technologies:
- HTML
- CSS
- JavaScript
- React
- Vite
- React Router
- Material UI
- Git

## Data model

Task properties:
- id: string
- title: string
- description: string
- status: string
- priority: string
- tags: array of strings
- dueDate: string

All tasks are stored in one array and grouped by status.

Example:

```json
{
  "id": "1",
  "title": "Web project",
  "description": "Create the main page",
  "status": "todo",
  "priority": "high",
  "tags": ["web", "study"],
  "dueDate": "2026-12-15"
}
```

Validation rules:
- Each task must have a unique ID.
- The title must not be empty.
- Status must be todo, in-progress or done.
- Priority must be low, medium or high.
- The due date must be valid if provided.

Statistics:
- Total number of tasks
- Number of tasks in each column
- Percentage of tasks in each column
- Completion percentage based on finished tasks
- Progress is 0% when there are no tasks

## Data source

- Tasks and filters stored in localStorage
- Empty board on first launch
- Restore saved data after refresh
- Error message if local storage fails
- No external API or network loading required
- No database

## Interface plan

- English interface
- Dark theme
- Carbon and teal colors
- Material UI
- Three columns on desktop
- Vertical layout on mobile

Colors:
- Background: #15191E
- Navbar and columns: #20262D
- Cards: #2A323B
- Buttons: #25817E
- Primary text: #E9EEF4
- Secondary text: #A8B4C0
- Todo: #849AB1
- In Progress: #D5A862
- Done: #50BAAA

Material UI components:
- AppBar
- Container
- Grid
- Stack
- Card
- Button
- Typography
- TextField
- Chip
- Dialog
- Snackbar
- Alert

Initial sketch:

```text
+----------------------------------------------------+
| Kanban Task Board                Board | Overview  |
+----------------------------------------------------+
|                                                    |
| Total tasks      In Progress      Completed        |
|                                                    |
| Completion progress                                |
|                                                    |
| Search tasks     Priority     Tag     Add Task     |
|                                                    |
|   Todo        In Progress          Done            |
| +---------+   +---------+       +---------+        |
| | Task 1  |   | Task 3  |       | Task 5  |        |
| +---------+   +---------+       +---------+        |
| | Task 2  |   | Task 4  |                          |
| +---------+   +---------+                          |
|                                                    |
+----------------------------------------------------+
```

## Accessibility plan

- Keyboard navigation
- Accessible move buttons
- Form labels
- Clear headings
- Readable text and color contrast
- Validation messages
- Status and priority indicated by text and color
- Alternative text for images if used

## Testing plan

- Adding tasks
- Editing tasks
- Deleting tasks
- Moving tasks
- Searching and filtering
- Form validation
- Persistence of tasks and filters after refresh
- Navigation and invalid routes
- Desktop and mobile layouts
- Keyboard navigation
- Empty board
- Search without results
- Invalid task ID
- Progress calculation with no tasks
- Local storage errors
- Production build
- Browser console errors

## Task breakdown

1. Planning
2. Project setup
3. Theme and navigation
4. Kanban board
5. Adding tasks
6. Editing and deleting tasks
7. Moving tasks between columns
8. Search and filters
9. Local storage
10. Task details and overview
11. Responsive design and accessibility
12. Testing
13. Documentation

## Changes during development

## Completion evidence