# NextAPI - Next Steps

Congratulations! The core foundation of your **All-in-One API Testing Platform** is built.

## 🚀 Current Features
- **Modern UI**: Dark/Light mode, ShadCN components, Resizable panels.
- **Request Builder**: Supports GET, POST, PUT, DELETE, PATCH.
- **Param & Header Management**: Interactive Key-Value tables.
- **API Runner**: Server-side proxy handling CORS seamlessly.
- **Response Viewer**: JSON pretty printing, Status, Time, Size metrics.

## 🛠 Next Implementation Steps

1.  **Authentication & Users** (Priority: High)
    -   Integrate Clerk, NextAuth, or Supabase Auth.
    -   Create `users` table in PostgreSQL.

2.  **Collections & Saving** (Priority: High)
    -   Create `collections` and `requests` tables.
    -   Implement "Save Request" functionality.
    -   Build the hierarchical Sidebar tree.

3.  **Environment Variables**
    -   Create an environment switching UI.
    -   Implement variable substitution (e.g. `{{baseUrl}}/users`).

4.  **Advanced Body Editor**
    -   Integrate Monaco Editor properly for JSON body editing.
    -   Support "Form Data" and "x-www-form-urlencoded".

5.  **History**
    -   Persist request history to LocalStorage or DB.

## 🏃 Run the App
```bash
npm run dev
```

## 📦 Run Production Build
```bash
npm run build
npm start
```
