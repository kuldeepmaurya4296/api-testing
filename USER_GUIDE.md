# User Guide - NextAPI Testing Platform

## Overview
NextAPI is an "All-in-One API Testing Platform" designed to be a lightweight, privacy-focused alternative to tools like Postman. It runs entirely in your browser (client-side) for maximum security and speed, with a proxy backend for CORS handling where necessary.

## Key Features
- **HTTP Methods:** GET, POST, PUT, DELETE, PATCH
- **Request Configuration:**
  - **Query Params:** Easy key-value editor.
  - **Headers:** Custom header support.
  - **Authorization:** Bearer Token support.
  - **Body:** JSON body editor with validation.
- **Privacy:** No data is stored on our servers. (Local Storage coming soon).
- **Theming:** Dark/Light mode support.

## How to Use

### 1. Send a Request
1. Enter the API URL in the top input bar.
2. Select the HTTP Method (GET is default).
3. Click **Send**.
4. View the status, timing, and JSON response in the right-hand panel.

### 2. Authentication
1. Go to the **Authorization** tab in the left panel.
2. Select **Bearer Token**.
3. Paste your token. It will be automatically added as a header.

### 3. Sending JSON Body
1. Select POST, PUT, or PATCH.
2. Go to the **Body** tab.
3. Enter valid JSON.
   - Example: `{ "name": "John", "email": "john@example.com" }`

### 4. Copying Response
- Hover over the response JSON area.
- Click the **Copy** icon in the top right corner to copy the raw JSON to your clipboard.

## Troubleshooting
- **CORS Errors:** If you see a Network Error, the API might not support Cross-Origin requests from the browser. 
- **Invalid JSON:** If the Body tab shows an error toast, check your JSON syntax (quotes, commas).

## Future Roadmap
- Collections & History persistence.
- WebSocket support.
- Team workspaces.
