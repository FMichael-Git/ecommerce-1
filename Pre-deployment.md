# DevOps Deployment of a legacy E-Commerce Store.

I chose a legacy application that was created in mid 2019 for this DevOps project. Reason being that I want to task my ability of navigating and managing compatibility issues that will arise on dependencies versions. It is the responsibility of DevOps engineer to figure it out on time. First step is to deploy locally to test the application, and this is what this prediployment stage is all about. Deployment on cloud, AWS or Azure comes later... Come with me...

# The repository contains a full-stack MERN application (MongoDB, Express, React, Node.js). 

## System Architecture

The application is architected as a decoupled 3-tier system:

1. **Presentation Tier**: React SPA serving on port `3000`.
2. **Logic Tier**: Node.js RESTful API serving on port `5000`.
3. **Data Tier**: MongoDB instance running on port `27017`.

---

##  Prerequisites & Environment Setup

### 1. Chocolatey installer

This project utilizes `node-sass ^4.14.1`, which has a strict binding to **Node.js 14**. Using higher versions will cause binary compilation errors.

I tried using NVM to install node and npm but this does not work on my local system. I thereby used chocolatey since I also have that installed on my local machine.

```bash
choco install nodejs --version="12.22.12"

node -v 
 "v12.22.12"

npm -v 
"6.14.16".


```

### 2. Docker Engine

Required for orchestrating the stateful MongoDB service to ensure a clean local environment without polluting the host OS with database binaries.

---

##  Step-by-Step Deployment

### Step 1: Orchestrate the Data Tier

Created docker-compose.yml at the backend and deployed a docker container for MongoDB database.


Start the database:

Bash

```bash

docker-compose up -d

```

### Step 2: Backend Environment Configuration

The backend is designed to follow **Twelve-Factor App** principles. I decouple the config by creating a `backend/.env` file.

**`I created .env` with below Content:**

```env
PORT=5000
DB_CONNECTION=mongodb://localhost:27017/ecommerce-mongo
SECRET_KEY=
NODE_ENV=development

```
```bash
cd backend
npm install
npm run start

Connected to db
```
This only came after repointing connections to mongo docker container on the keys_dev.js, db.js, app.js, and mongoose. The fronend also did not come up until redux was reconfigured. Since there is no one to send developers code issues to. I had to do software engineer and devops jobs at the same time.

### Step 3: Started Frontend Provisioning

The project include a custom script to automate the installation of the frontend dependencies from the backend root. After codes manipulation and tunning.... it came up...

```bash
npm run client-install

```

```bash
npm run dev
npm install
npm start

```




```mermaid

flowchart TD
    Start([Start Deployment]) --> Docker[Launch MongoDB Container]
    Docker --> PortMapping{Port 27017 Open?}
    
    PortMapping -- No --> Error1[Check Docker Desktop / Logs]
    PortMapping -- Yes --> Env[Load .env / keys_dev.js]
    
    Env --> Backend[Initialize Express Server]
    Backend --> DBConn{Mongoose Connect?}
    
    DBConn -- Failed --> Error2[Check Connection String]
    DBConn -- Success --> Log[Console: 'conected to db']
    
    Log --> Concurrent[Run Frontend Dev Server]
    Concurrent --> Ready[[App Live on Port 3000]]
    
    style Start fill:#f9f,stroke:#333
    style Ready fill:#00ff00,stroke:#333,color:#000
    style Docker fill:#2496ed,color:#fff
```

