# Border Ease Server

Border Ease is a comprehensive backend server for the Visa Navigator portal, designed to streamline the visa application and tracking process.

## Live Site
[https://border-ease-server.onrender.com](https://border-ease-server.onrender.com/)

## Features
*   **Robust API Architecture:** Built with Node.js and Express.js for scalable performance.
*   **Database Integration:** Utilizes MongoDB for efficient storage and retrieval of visa and user data.
*   **Secure Configuration:** Implements environment variables to protect sensitive credentials.
*   **Comprehensive CRUD:** Supports full Create, Read, Update, and Delete operations for Visa management.
*   **Application Tracking:** Manages user visa applications with dedicated endpoints.

## Technology Stack
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB
*   **Utilities:** CORS, Dotenv

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd Border-Ease-Server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your MongoDB credentials:
    ```env
    DB_USERNAME=your_username
    DB_PASSWORD=your_password
    ```

4.  **Run the server:**
    ```bash
    node index.js
    ```
    Or with nodemon:
    ```bash
    nodemon index.js
    ```

## API Endpoints

### Visas
*   `GET /visas` - Retrieve all visas
*   `GET /visas/:id` - Retrieve a single visa by ID
*   `GET /visas/user/:email` - Retrieve visas added by a specific user
*   `POST /visas` - Add a new visa
*   `PUT /visas/:id` - Update an existing visa
*   `DELETE /visas/:id` - Delete a visa

### Applications
*   `GET /applications` - Retrieve all applications
*   `GET /applications/user/:email` - Retrieve applications for a specific user
*   `POST /applications` - Submit a new visa application
*   `DELETE /applications/:id` - Cancel an application

### Users
*   `GET /users` - Retrieve all users
*   `POST /users` - Create or update a user
