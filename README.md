# 🎬 myFlix Angular Client

**Author:** Saguna Nathani  
**Version:** 1.0.0

This Angular single-page application (SPA) is the client-side interface for the **myFlix Movie API**.
A modern Angular frontend for the **myFlix Movie App**, which interacts with a REST API backend to display movies, directors, genres, and user data.  
This client allows users to register, log in, manage their favorite movies, and explore detailed movie information.

It allows users to:

- Register and log in securely
- Browse and view detailed movie information
- Add or remove favorite movies
- Manage their user profiles

---

## 🚀 Features

### 🔐 User Authentication

- User registration
- User login with JWT token storage
- Session persistence via `localStorage`

### 🎞️ Movie Data

- View all movies
- View details of a single movie
- Explore movie genres and directors

### 👤 User Management

- Retrieve user information
- Edit user profile
- Delete user account
- Add or remove favorite movies

### 🌐 API Integration

- Fully connected to hosted backend API
- Handles all CRUD operations for movies and users
- Includes error handling for failed API calls

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/sagunanathani/myFlix-Angular-client.git
cd myFlix-Angular-client

Run the Angular development server
ng serve
or
ng serve --open
Then open your browser at http://localhost:4200

🎯 API Endpoints
The frontend connects to the following backend endpoints:

👥 User
Method	    Endpoint	        Description
POST	    /users	            Register a new user
POST	    /login	            User login
GET	        /users/:username	Get user info
PUT	        /users/:username	Edit user info
DELETE	    /users/:username    Delete user
```

🎬 Movies
Method Endpoint Description
GET /movies - Fetch all movies
GET /movies/:title - Fetch a single movie
GET /directors/:name - Get director info
GET /genres/:name - Get genre info

❤️ Favorites
Method Endpoint Description
GET /users/:username/movies - Get favorite movies
POST /users/:username/movies/:movieId - Add movie to favorites
DELETE /users/:username/movies/:movieId - Remove movie from favorites

Backend API hosted on Render:
👉 https://myflix-movie-api-2r07.onrender.com

🧱 Features Overview:
🧩 MovieCard Component
Created a standalone MovieCard component.
Uses FetchApiDataService to fetch all movies dynamically.
Displays movies using Angular Material’s MatCard layout.
Implements responsive, scrollable movie grid.
Uses \*ngFor to loop over movie data.
Includes dialog and close button for enhanced UX.

🏠 Welcome Page & Routing
Added a standalone WelcomePage component as the landing page.
Implemented Sign Up and Login dialogs with Angular Material.
Configured routes for /welcome and /movies with a default redirect.
Integrated RouterOutlet for dynamic navigation.
Designed a responsive, animated welcome page with floating movie icons.
Ensured consistent, modern UI design with SCSS styling.

🧰 Technologies Used
Angular 20+ (Standalone Components)
RxJS for asynchronous operations
HttpClientModule for API communication
SCSS for styling
Angular Material (Dialog, Card, FormField, Button)
Angular Signals for reactive state management
LocalStorage for token/session persistence
TypeScript, HTML, SCSS
FetchApiDataService for backend integration

📦 Deployment to GitHub Pages
When you update your project, run these commands to rebuild and deploy your latest version:

ng build --configuration production --base-href=/myFlix-Angular-client/
cd dist/myFlix-Angular-client
git add .
git commit -m "Update site"
git push -f origin gh-pages

Your site will be available at:
🌐 https://sagunanathani.github.io/myFlix-Angular-client/

🧠 Documentation
Documentation for this project was created using JSDoc (for the API) and TypeDoc (for the Angular client)
as part of the CareerFoundry Achievement tasks.

🧩 TypeDoc (Angular Client)
Generates documentation for Angular TypeScript files.

Command used:
🛠️ Install TypeDoc
npm install --save-dev typedoc

🧾 Generate Documentation
Run this command to generate docs for the Angular app:
npx typedoc --out docs ./src
npx typedoc
npx http-server ./docs

🌍 View Documentation
After generation, open the file:
/docs/index.html
in your browser or using Live Server (right-click → “Open with Live Server” in VS Code).

Output directory: /docs
Covers:
App
WelcomePage
UserRegistrationForm
UserLoginForm
MovieCard
FetchApiDataService

⚙️ JSDoc (Node.js API)
Generates API documentation from code comments.

Command used:
Install JSDoc - npm install --save-dev jsdoc
Generate Documentation
If you have a jsdoc.json file in main folder, run:
npx jsdoc -c jsdoc.json
Or directly:
npx jsdoc ./index.js -d out

🌍 View Documentation
After generation, open the file:
/out/index.html
in your browser to view the API documentation.

Output directory: /out
Covers:
Movie endpoints
User routes
Authentication
Data models and middleware

🧾 Output Folders
Tool Folder Description
TypeDoc /docs Angular Client Documentation
JSDoc /out Node.js API Documentation

👩‍💻 Author
Saguna Nathani
CareerFoundry Full-Stack Web Development Achievement
📅 Version: 1.0.0

✅ Summary
✔️ Created API documentation using JSDoc
✔️ Created Angular documentation using TypeDoc
✔️ Deployed Angular client to GitHub Pages
✔️ Connected Angular frontend with hosted Render API
✔️ Verified functionality and UI consistency

Next time when rebuild this steps:-

1️⃣ Build for production
ng build --configuration production
This generates the dist/ folder with optimized files.
Important: Check which subfolder is inside dist/. Usually it’s named after your project, e.g., dist/myFlix-Angular-client/.
Sometimes, Angular creates a browser/ folder inside that, depending on your Angular version.

2️⃣ Deploy from the main dist folder
npx angular-cli-ghpages --dir=dist/myFlix-Angular-client
This is usually enough for standard Angular apps.
It pushes your files to the gh-pages branch automatically.

3️⃣ Deploy from the browser folder (optional)
npx angular-cli-ghpages --dir=dist/myFlix-Angular-client/browser
Only needed if your Angular version (v13+) or workspace configuration creates a browser subfolder inside dist.
Otherwise, it’s redundant and might even overwrite the previous deployment.

✅ Key tip for next time:
Before running npx angular-cli-ghpages, always check which folder actually contains the index.html after build. Deploy that folder, not just dist/.
