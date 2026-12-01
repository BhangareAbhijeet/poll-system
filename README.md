# OpinionHub – Community Polling Platform

OpinionHub is a full-stack community polling application where users can create polls, share questions, vote on different options, and explore community opinions.

Built with **Java Spring Boot, Spring Security, JWT, MySQL, React.js, and Tailwind CSS**, OpinionHub provides a responsive interface and secure REST API architecture.

<!-- Replace this image with an updated application screenshot if needed. -->

## Features

### Authentication & User Management

* User registration and login.
* JWT-based authentication.
* Secure password hashing.
* Username availability validation.
* Email availability validation.
* User profile pages.
* Logout and authentication state management.

### Poll Management

* Create polls with custom questions.
* Add and remove poll options.
* Configure poll duration using days and hours.
* Validate poll questions and choices.
* Display community polls.

### Voting System

* Vote on available poll options.
* Prevent unauthenticated users from voting.
* Display voting results and percentages.
* Highlight selected choices.
* Display winning options after poll expiration.
* Show total votes and poll status.

### User Profiles

* View user information.
* Display polls created by a user.
* Display polls voted on by a user.
* Navigate between profile tabs.

### Feed & Interface

* Community poll feed.
* Paginated poll loading.
* Load more functionality.
* Responsive navigation.
* Custom notification system.
* Reusable React UI components.
* Tailwind CSS styling.

## Technology Stack


| Layer             | Technologies                                  |
| ----------------- | --------------------------------------------- |
| Frontend          | React.js 16.5.2                               |
| Routing           | React Router 4.3.1                            |
| Styling           | Tailwind CSS 3.4.17                           |
| UI Components     | Custom React components inspired by Shadcn/ui |
| Backend           | Java, Spring Boot 2.5.5                       |
| Security          | Spring Security, JWT                          |
| ORM               | Spring Data JPA, Hibernate                    |
| Database          | MySQL                                         |
| Build Tool        | Maven                                         |
| API Communication | Fetch API, REST                               |
| Development Tools | VS Code, Git, GitHub                          |

## Project Architecture

```
OpinionHub/
│
├── polling-app-client/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   └── App.js
│   │   │
│   │   ├── common/
│   │   │   ├── ui/
│   │   │   │   ├── Button.js
│   │   │   │   ├── Input.js
│   │   │   │   ├── Avatar.js
│   │   │   │   ├── Tabs.js
│   │   │   │   ├── RadioGroup.js
│   │   │   │   └── Icon.js
│   │   │   ├── AppHeader.js
│   │   │   └── NotificationCenter.js
│   │   │
│   │   ├── poll/
│   │   │   ├── NewPoll.js
│   │   │   ├── Poll.js
│   │   │   └── PollList.js
│   │   │
│   │   ├── user/
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── profile/
│   │   │
│   │   ├── util/
│   │   │   ├── APIUtils.js
│   │   │   ├── Colors.js
│   │   │   └── Helpers.js
│   │   │
│   │   ├── constants/
│   │   ├── index.js
│   │   ├── index.css
│   │   └── tailwind.css
│   │
│   ├── tailwind.config.js
│   ├── config-overrides.js
│   └── package.json
│
├── polling-app-server/
│   ├── src/main/java/com/example/polls/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── exception/
│   │   ├── model/
│   │   ├── payload/
│   │   ├── repository/
│   │   ├── security/
│   │   ├── service/
│   │   └── util/
│   │
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql
│   │
│   └── pom.xml
│
├── screenshot.png
└── README.md
```

## Application Architecture

```
             React Frontend
                   |
          Tailwind CSS UI
                   |
             APIUtils.js
                   |
              REST API
                   |
          Spring Boot Backend
                   |
          Spring Security + JWT
                   |
            Spring Data JPA
                   |
                MySQL
```

## Getting Started

### Prerequisites

Install the following:

* Java Development Kit 11
* Apache Maven
* Node.js and npm
* MySQL Server
* Git

### 1. Clone the repository

```
git clone https://github.com/BhangareAbhijeet/poll-system.git
```

```
cd poll-system
```

### 2. Configure MySQL

Open MySQL Workbench or MySQL CLI.

Create the database:

```
CREATE DATABASE polling_app;
```

The backend uses Hibernate to update the database schema.

The application also seeds these roles:

* ROLE\_USER
* ROLE\_ADMIN

### 3. Configure backend environment variables

Open a new Windows PowerShell terminal:

```
$env:DB_USERNAME = "your_mysql_username"
$env:DB_PASSWORD = "your_mysql_password"
$env:APP_JWT_SECRET = "your_long_secure_jwt_secret"
```

Keep these values in the same PowerShell session when starting the backend.

### 4. Run the Spring Boot backend

```
cd polling-app-server
```

Build the backend:

```
mvn clean install
```

Start the application:

```
mvn spring-boot:run
```

Backend URL:

```
http://localhost:8080
```

### 5. Run the React frontend

Open another PowerShell terminal:

```
cd polling-app-client
```

Install dependencies:

```
npm install
```

Start the frontend:

```
npm start
```

The development script starts the Tailwind CSS watcher and React development server together.

Frontend URL:

```
http://localhost:3000
```

### 6. Production build

```
cd polling-app-client
npm run build
```

The Tailwind stylesheet is generated before the React production build.

## REST API Endpoints

Base URL:

```
http://localhost:8080/api
```

### Authentication


| Method | Endpoint                    | Description         |
| ------ | --------------------------- | ------------------- |
| POST   | `<span>/auth/signup</span>` | Register a user     |
| POST   | `<span>/auth/signin</span>` | Authenticate a user |

### User Management


| Method | Endpoint                                       | Description       |
| ------ | ---------------------------------------------- | ----------------- |
| GET    | `<span>/user/me</span>`                        | Get current user  |
| GET    | `<span>/user/checkUsernameAvailability</span>` | Check username    |
| GET    | `<span>/user/checkEmailAvailability</span>`    | Check email       |
| GET    | `<span>/users/{username}</span>`               | Get user profile  |
| GET    | `<span>/users/{username}/polls</span>`         | Get created polls |
| GET    | `<span>/users/{username}/votes</span>`         | Get voted polls   |

### Poll Management


| Method | Endpoint                             | Description         |
| ------ | ------------------------------------ | ------------------- |
| GET    | `<span>/polls</span>`                | Get paginated polls |
| GET    | `<span>/polls/{pollId}</span>`       | Get poll by ID      |
| POST   | `<span>/polls</span>`                | Create a poll       |
| POST   | `<span>/polls/{pollId}/votes</span>` | Submit a vote       |

Protected endpoints require a valid JWT bearer token where applicable.

## Security

OpinionHub uses:

* Spring Security for authentication and authorization.
* JSON Web Tokens for stateless authentication.
* PasswordEncoder for password hashing.
* Role-based authorization.
* Protected API endpoints.
* Bearer token authorization headers.

The frontend stores the access token in localStorage and attaches it to authenticated API requests.

## Frontend UI Architecture

The frontend uses Tailwind CSS and custom reusable components instead of Ant Design.

Reusable UI components include:

* Button
* Input
* Avatar
* Tabs
* RadioGroup
* Icon
* Select
* Textarea
* NotificationCenter

This approach keeps styling consistent and allows components to be reused across application pages.

## Environment Configuration


| Variable                              | Description               |
| ------------------------------------- | ------------------------- |
| `<span>DB_USERNAME</span>`            | MySQL username            |
| `<span>DB_PASSWORD</span>`            | MySQL password            |
| `<span>APP_JWT_SECRET</span>`         | JWT signing secret        |
| `<span>REACT_APP_API_BASE_URL</span>` | Optional frontend API URL |

Default frontend API URL:

```
http://localhost:8080/api
```

## Future Enhancements

* Real-time voting updates using WebSockets.
* Poll search and filtering.
* Admin dashboard.
* Poll analytics and charts.
* Docker-based deployment.
* Cloud hosting and CI/CD.
* Improved automated test coverage.

## Learning Outcomes

This project demonstrates practical experience with:

* Java Full Stack Development.
* Spring Boot REST API development.
* Spring Security and JWT authentication.
* MySQL database integration.
* React component architecture.
* API integration and state management.
* Tailwind CSS and reusable UI development.
* Git and GitHub workflows.

## Author

**Abhijeet Bhangare**

GitHub: [BhangareAbhijeet](https://github.com/BhangareAbhijeet)

Project Repository: [OpinionHub – Poll System](https://github.com/BhangareAbhijeet/poll-system)

---

⭐ If you find this project useful, consider giving the repository a star.
