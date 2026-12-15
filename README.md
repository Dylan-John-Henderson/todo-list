# My Tasks: React Todo App

My Tasks is a responsive todo list app built with React, React Router and Vite as part of the Code the Dream React course. Users log on, then add, edit, complete, delete, search, sort and filter their todos, which are saved through the CTD tasks API.

## Features

- Log on and log off with session cookies and CSRF token protection
- Add new todos with validation (no empty titles, 100 character limit)
- Mark todos complete or active again with a custom checkbox
- Edit a todo's title inline (press Escape to cancel)
- Delete todos
- Filter by All, Active or Completed, kept in the URL so views can be bookmarked
- Search todos by title and sort by date created or title
- Pagination for long lists
- Profile page with todo statistics and a completion progress bar
- Protected routes that send logged-out users to the log on page
- Optimistic updates that roll back with a friendly message if the server request fails
- Loading, error and empty states throughout
- Responsive layout for phones, tablets and desktops

## Technologies Used

- [React 19](https://react.dev/)
- [React Router 7](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- CSS Modules with CSS custom properties
- ESLint

## Screenshots

### Desktop

![Todo list on desktop](docs/screenshots/desktop.png)

![Profile page on desktop](docs/screenshots/profile.png)

### Mobile

<img src="docs/screenshots/mobile.png" alt="Todo list on mobile" width="320" />

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Dylan-John-Henderson/todo-list.git
   cd todo-list
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from the example and set the API target:

   ```bash
   cp .env.example .env
   ```

   ```
   VITE_TARGET=https://ctd-learns-node-l42tx.ondigitalocean.app
   ```

   During development, Vite forwards `/api` requests to this address so the browser treats them as same-origin.

4. Start the development server:

   ```bash
   npm run dev
   ```

   Then open [http://localhost:3001](http://localhost:3001).

## Available Scripts

| Script            | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite development server with hot reloading and API proxy |
| `npm run build`   | Creates an optimised production build in the `dist` folder          |
| `npm run preview` | Serves the production build locally so you can test it              |
| `npm run lint`    | Checks the code with ESLint                                         |

## Design Decisions

- **CSS Modules.** Each component has its own `.module.css` file, so class names are scoped automatically and styles stay next to the component they belong to. There is no extra dependency because Vite supports CSS Modules out of the box.
- **Design tokens.** `src/index.css` defines CSS custom properties for colours, type sizes, spacing, radii and motion. Each colour has one job: **primary** (indigo) for main actions and the current page, **secondary** (grey) for neutral buttons and surfaces, **accent** (green) for completed todos and progress, and **danger** (red) for delete actions and errors. Text and background pairs meet WCAG AA contrast.
- **Reusable components.** `Button` provides consistent primary, secondary, ghost and danger variants. `LoadingState`, `ErrorState` and `EmptyState` keep feedback consistent across pages.
- **Accessibility.** Every input has a label, errors are linked with `aria-describedby`, keyboard focus is always visible, and every tappable element is at least 44px. Animations are reduced for users who prefer reduced motion.
- **Mobile first.** Layouts use flexbox and wrap naturally. On narrow screens the add form and todo actions stack so nothing scrolls sideways.
- **Security.** Text inputs have maximum lengths, titles are trimmed and cleaned before saving, required fields are checked before submitting, and error messages never show status codes or server responses. React escapes all rendered text, and no secrets are bundled into the client.

## Future Improvements

- Deploy to a static host such as Vercel, with a rewrite that forwards `/api` requests to the backend
- Due dates and reminders for todos
- Drag and drop to reorder todos
- Dark mode using the existing colour tokens
- Undo after deleting a todo
- Automated tests with Vitest and React Testing Library
- Keep the session after a page refresh

## License

This project is licensed under the [MIT License](LICENSE).

## Contact

Dylan John Henderson: [GitHub profile](https://github.com/Dylan-John-Henderson)
