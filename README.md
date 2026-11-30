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

The frontend runs at http://localhost:3000 and the API at http://localhost:8080.

## Kubernetes secrets

Copy the `deployments/*.env.example` files to corresponding `.env` files, replace the placeholder passwords, then apply the Kustomize configuration. The `.env` files are ignored by Git.
