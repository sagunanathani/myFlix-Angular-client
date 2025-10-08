# myFlix Angular Client

A modern Angular frontend for the **myFlix Movie App**, which interacts with a REST API backend to display movies, directors, genres, and user data. This client allows users to register, login, manage their favorite movies, and explore detailed movie information.

---

## Features

- **User Authentication**

  - User registration
  - User login with JWT token storage
  - Session persistence via localStorage

- **Movie Data**

  - View all movies
  - View details of a single movie
  - Explore movie genres and directors

- **User Management**

  - Retrieve user information
  - Edit user profile
  - Delete user account
  - Add or remove favorite movies

- **API Integration**
  - Fully connected to hosted backend API
  - Handles all CRUD operations for movies and users
  - Includes error handling for failed API calls

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sagunanathani/myFlix-Angular-client.git
```

2. Run the Angular development server:
   ng serve
   ng serve --open
   Open browser at http://localhost:4200.

3. API Endpoints
   The frontend connects to the following backend endpoints:
   User
   POST /users – register a new user
   POST /login – user login
   GET /users/:username – get user info
   PUT /users/:username – edit user info
   DELETE /users/:username – delete user

Movies
GET /movies – fetch all movies
GET /movies/:title – fetch a single movie
GET /directors/:name – get director info
GET /genres/:name – get genre info

Favorites
GET /users/:username/movies – get favorite movies
POST /users/:username/movies/:movieId – add a movie to favorites
DELETE /users/:username/movies/:movieId – remove a movie from favorites

Backend API hosted on Render: https://myflix-movie-api-2r07.onrender.com

## Features

- **User Registration:** Users can sign up with username, password, email, and birthday.
- **User Login:** Users can log in to access the movie catalog.
- **Reactive Login State:** Movies are displayed only to logged-in users.
- **Movie Display:** Fetches and displays movies from the backend API using Angular Signals.
- **Responsive Design:** Registration and login dialogs are responsive on desktop and mobile.
- **Notifications:** Uses Angular Material SnackBar to show success/error messages.

4. Technologies Used
   Angular 20+ (Standalone components)
   RxJS for asynchronous operations
   HttpClientModule for API calls
   SCSS for styling
   LocalStorage for token and session management
   Angular Material (Dialog, Card, Form Field, Button)
   Angular Signals for reactive state management
   TypeScript, HTML, SCSS
   FetchApiDataService for API integration
