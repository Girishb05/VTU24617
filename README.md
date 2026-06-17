# Notification App FE

A React front-end for viewing notifications, including a priority notifications page with filters and persistence for seen items.

## Project overview

- `AllNotifications` page: shows all notification cards.
- `PriorityNotifications` page: filters by type, selects top notifications, and tracks notifications the user has marked as seen.
- Uses `axios` for data fetching, MUI components for UI, and local storage to persist seen notification IDs.

## Installation

1. Open the project folder:
   ```bash
   cd notification-app-fe
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm start
   ```

## Available scripts

- `npm start` — run app in development mode.
- `npm run build` — create production build in `build/`.
- `npm test` — run the test runner.
- `npm run eject` — eject CRA configuration (one-way).

## Important files

- `src/App.js` — app shell, router, and navigation.
- `src/pages/AllNotifications.jsx` — page showing all notifications.
- `src/pages/PriorityNotifications.jsx` — page showing priority notifications.
- `src/api/notificationApi.js` — fetches notifications and provides fallback data.
- `src/services/priorityService.js` — sorts notifications by priority.
- `src/components/NotificationCard.jsx` — individual notification card UI.

## Notes and comments

Use this section to add your own notes or comments about the app.

- Comment idea: note where data is loaded from `notificationApi.js`.
- Comment idea: explain how `PriorityNotifications` uses `localStorage`.
- Comment idea: add any future improvements you want, such as search, paging, or real API auth.

### Example comment

> `PriorityNotifications.jsx` keeps track of seen notification IDs in local storage, so the state persists when the user refreshes the page.

## Troubleshooting

- If build fails, make sure packages are installed and Node.js is up to date.
- Resolve any React import/export mismatches by checking file names and exported function names.

## Learn more

- [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React documentation](https://reactjs.org/)
