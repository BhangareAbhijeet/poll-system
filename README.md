# poll-system

OpinionHub is a full-stack polling app with a Spring Boot API and a React frontend.

## Run locally

Requirements: Java 11, Maven, Node.js, npm, and MySQL.

Create the `polling_app` database in MySQL, then set the backend environment variables in PowerShell:

```powershell
$env:DB_USERNAME = "your-mysql-username"
$env:DB_PASSWORD = "your-mysql-password"
$env:APP_JWT_SECRET = "your-long-random-signing-key"
```

Start the backend:

```powershell
cd polling-app-server
mvn spring-boot:run
```

In another terminal, start the frontend:

```powershell
cd polling-app-client
npm install
npm start
```

Tailwind CSS is generated automatically. `npm start` watches Tailwind alongside the React development server, and `npm run build` generates the production stylesheet before building.

The frontend runs at http://localhost:3000 and the API at http://localhost:8080.
