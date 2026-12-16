
<!-- About the project -->
<h3 align="center">File Uploader</h3>
    <p align="center">
  <b><a href="https://file-uploader-2hg6.onrender.com/ target="_blank"" >https://file-uploader-2hg6.onrender.com/</a></b>
  </p>
A full-stack cloud file storage application inspired by Google Drive. Users can create accounts, organize files into folders, and upload, download, and delete files or folders through a web interface.

This application uses Express for its REST API and serves a vanilla JavaScript frontend alongside HTML and Tailwind CSS. PostreSQL stores user accounts, folders, and file metadata while Supabase Storage stores the actual files. The application is deployed on Render.

<!-- Key Features -->

## Key Features
* **Authentication:** Sign up with the application through a Username and Password or with Google OAuth through Passport.js
* **Persistent Sessions:** Users stay logged in with PostgreSQ-backed sessions after closing the site
* **Folder Management:** Create, Navigate, and Rename folders with a web interface
* **File Management:** Upload, Delete, and Download files under folders
* **Validation:** Server-sided input validation and resource ownership checks
* **Testing:** Automated unit, integrated, and E2E browser testing
* **CI/CD:** Github Actions CI and CI-gates deployment through Render

<!-- Tech Stack -->
## Tech Stack
|Categories|Technologies|
|---|---|
|Frontend|HTML,CSS,JavaScript,Tailwind CSS|
|Backend|Express.js,Node.js|
|Database|PostrgreSQL, Prisma ORM|
|Authentication|Passport.js,express-session,Google-OAuth 2.0, Prisma Session Store, bcryptjs
|Testing|Vitest, Playwright|
|Validation|express-validator|
|DevOps|GitHub Actions, Render|

<!-- Getting started / Installation -->

<!-- Database Schema -->

<!-- Project Organization -->

## Architecture ##
This project is built as a layered monolith with Node.js and Express. A single Express application serves the frontend and handles API requests through routes, middleware, and controllers. Prisma connects to Supabase-hosted PostgreSQL for application data and sessions, while Supabase Storage stores uploaded files.

```mermaid
flowchart TD
A[Frontend: HTML, Tailwind CSS, JavaScript] --> B[Express]
B[Express] --> C[Routes and Middleware]
C[Routes and Middleware] --> D[Controllers]
D[Controllers] --> E[(Supabase Storage SDK)]
D[Controllers] --> F[Prisma ORM]
F[Prisma ORM] --> G[(PostrgreSQL)]
E[(Supabase Storage SDK)] --> H[Private File Bucket]
```

## Database Schema ##
<img width="560" height="829" alt="Screenshot 2026-12-16 020959" src="https://github.com/user-attachments/assets/3fe6e3a0-9051-4eca-be63-3b3e0ef2baef" />

## Project Setup ##
### 1. Clone and install ###
``` bash
git clone https://github.com/dmartinez6319/file-uploader.git
cd file-uploader
npm ci
```
### 2. Configure Environment variables ###
``` bash
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/file_uploader
SESSION_SECRET=YOUR_RANDOM_SESSION_SECRET
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
```
Create the PostgreSQL database if it doesn't already exist and configure Google OAuth and Supabase account with a user-files private bucket.
### 3. Generate Prisma Client and apply migrations to database ###
``` bash
npx prisma generate --config prisma7.config.js
npx prisma migrate deploy --config prisma7.config.js
```
### 4. Build tailwind CSS and start the application ###
``` bash
npm run build:css
npm run dev
```
Open <a href="http://localhost:3000">http://localhost:3000

## API Endpoints
### Authentication
|Method | Endpoint | Description
|---|---|---|
|GET|`/login`|Login page
|POST|`/login`|Authenticate with username/password
|GET|`/sign_up`|Sign up page
|POST|`/sign_up`|Register an account
|POST|`/logout`|Log out
|GET|`/auth/google`|Start google OAuth Request
|GET|`/auth/google/callback`|Handle google OAuth callbacks
|GET|`/api/user`|Retrieve authenticated user



### Folders and Files
|Method | Endpoint | Description
|---|---|---|
|GET|`/api/folders`|List the current user's folders
|GET|`/api/folders/:id`|List the selected folder's info
|POST|`/api/folders`|Create a new folder
|POST|`/api/folders/:id/files`|Upload a file into the selected folder
|PATCH|`/api/folders/:id`|Rename folder
|DELETE|`/api/folders/:id`|Delete Folder
|GET|`/api/files/:id`| List file info
|GET|`/api/files/:id/download`|Redirect to a signed download URL (provided by Supabase)
|DELETE|`/api/files/:id`|Delete File

## Author

Daniel Martinez — [GitHub](https://github.com/dmartinez6319)
