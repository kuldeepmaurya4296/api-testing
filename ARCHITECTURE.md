# All-in-One API Testing Platform - Architecture Design

## 1. Core Architecture
- **Framework**: Next.js 15+ (App Router)
- **State Management**: Zustand (for lightweight, scalable global state)
- **Styling**: Tailwind CSS v4 + Custom Design System (ShadCN-inspired)
- **Editor**: Monaco Editor (for JSON/Test scripting)
- **Icons**: Lucide React
- **Requests**: Axios (wrapped in a custom runner service)

## 2. Directory Structure
```
/app
  /api              # Next.js API Routes (Proxy/Backend)
  /(dashboard)      # Main App Layout
    /collections    # API Collections
    /runner         # Request Runner
    /environments   # Environment Manager
    /settings       # Global Settings
  /auth             # Authentication Pages
/components
  /ui               # Reusable UI Components (Button, Input, etc.)
  /request          # Request Builder Components
  /response         # Response Viewer Components
  /sidebar          # Navigation & Collections Sidebar
  /monaco           # Code Editor Wrapper
/lib
  /api              # API Runner Logic
  /store            # Zustand Stores
  /utils            # Helper functions
/hooks              # Custom React Hooks
/types              # JSDoc/Types for robust coding
```

## 3. Module Breakdown

### 3.1 Request Builder
- Supporting Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD
- Tabs: Params, Headers, Body (JSON, Form, XML, Raw), Auth, Settings

### 3.2 Response Viewer
- Status Code, Time, Size
- JSON Pretty Print (Monaco)
- Raw View / Preview
- Headers List

### 3.3 Environment Manager
- Key-Value pair storage
- Variable substitution logic (e.g., {{baseUrl}})

### 3.4 Collections
- Sidebar tree view
- Folders and Request hierarchy
- LocalStorage persistence (MVP) -> Cloud Sync (Later)

## 4. Implementation Steps
1. **Setup**: Install dependencies, configure Tailwind, setup Utils.
2. **UI Shell**: Create the Main Layout (Sidebar, Header, Main Content).
3. **State**: Setup Zustand store for `requestStore`.
4. **Editor**: Integrate Monaco Editor.
5. **Request Module**: Build the URL bar and Method selector.
6. **Tabs Module**: Build tabs for Headers, Body, Params.
7. **Execution**: Implement the actual HTTP request logic (via Proxy if needed for CORS).
8. **Response**: Display the results using Monaco.
