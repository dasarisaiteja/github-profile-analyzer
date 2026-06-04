# GitHub Profile Analyzer API

A backend service built using **Node.js**, **Express.js**, **MySQL**, and the **GitHub Public API**. This application analyzes GitHub user profiles, extracts useful insights, stores them in a MySQL database, and provides APIs to retrieve stored profile data.

---

## Features

* Fetch GitHub user profile data using GitHub Public API
* Analyze and store profile insights
* Store data in MySQL database
* Retrieve all analyzed profiles
* Retrieve a single analyzed profile
* Prevent duplicate entries using unique GitHub ID and username
* MVC project structure
* Environment variable support
* Error handling and validation

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub Public API
* Axios
* Nodemon

---

## Project Structure

```text
github-profile-analyzer/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── profileController.js
│
├── routes/
│   └── profileRoutes.js
│
├── .env
├── .gitignore
├── database.sql
├── package.json
├── server.js
└── README.md
```

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/dasarisaiteja/github-profile-analyzer

cd github-profile-analyzer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```env
PORT=5000

DB_USER=root
DB_PASSWORD=Root@12345
DB_NAME=github_analyzer

GITHUB_API=https://api.github.com/users
```

### 4. Create Database

Login to MySQL:

```bash
mysql -u root -p
```

Create database:

```sql
CREATE DATABASE github_analyzer;

USE github_analyzer;

CREATE TABLE github_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    github_id BIGINT UNIQUE,
    username VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    bio TEXT,
    public_repos INT,
    followers INT,
    following INT,
    location VARCHAR(255),
    profile_url TEXT,
    avatar_url TEXT,
    account_created_at DATETIME,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Run Application

```bash
npm run dev
```

Server starts on:

```text
http://localhost:5000
```

---

## API Endpoints

### Analyze GitHub Profile

**POST**

```http
/api/profiles/analyze/:username
```

Example:

```http
POST /api/profiles/analyze/octocat
```

Response:

```json
{
  "success": true,
  "message": "Profile analyzed and stored successfully"
}
```

---

### Get All Profiles

**GET**

```http
/api/profiles
```

Response:

```json
{
  "success": true,
  "count": 1,
  "data": []
}
```

---

### Get Single Profile

**GET**

```http
/api/profiles/:username
```

Example:

```http
GET /api/profiles/octocat
```

Response:

```json
{
  "success": true,
  "data": {}
}
```

---

## Sample Stored Insights

The application stores:

* GitHub ID
* Username
* Name
* Bio
* Public Repositories Count
* Followers Count
* Following Count
* Location
* Profile URL
* Avatar URL
* Account Creation Date
* Analysis Timestamp

---

## Testing

### Analyze Profile

```bash
curl -X POST http://localhost:5000/api/profiles/analyze/octocat
```

### Get All Profiles

```bash
curl http://localhost:5000/api/profiles
```

### Get Single Profile

```bash
curl http://localhost:5000/api/profiles/octocat
```

---

## Future Enhancements

* Store repository details
* Store most-used programming languages
* Store star count and fork count
* GitHub contribution statistics
* Pagination support
* Authentication and rate limiting
* Docker support

---

## Author

Dasari Sai Teja

Skills:

* Node.js
* Express.js
* MySQL
* Java
* Python
* HTML & CSS
* AWS Cloud Practitioner

---

## License

This project is developed for educational and assessment purposes.
