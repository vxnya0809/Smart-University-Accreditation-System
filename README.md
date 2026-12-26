# 🎓 Smart University Accreditation Management System

A web-based application designed to simplify and manage university accreditation activities through centralized department management, accreditation criteria tracking, document management, and institutional performance reporting.

## 📌 Project Overview

The **Smart University Accreditation Management System** is a full-stack web application developed to help educational institutions organize, monitor, and manage their accreditation processes efficiently.

The system provides a centralized platform where universities can manage departments, maintain accreditation criteria, upload supporting documents, monitor compliance, and generate institutional performance reports.

It aims to reduce manual documentation, improve data organization, and provide better visibility into the institution's accreditation progress.

## 🎯 Project Objectives

- To develop a centralized platform for managing university accreditation activities.
- To simplify department management and accreditation criteria tracking.
- To provide an organized system for uploading and managing accreditation documents.
- To monitor criteria compliance and institutional performance.
- To generate structured accreditation reports.
- To reduce manual work and improve the efficiency of accreditation management.

## ✨ Key Features

### 1. Dashboard
- Displays an overview of institutional accreditation activities.
- Shows department statistics and accreditation progress.
- Provides a summary of submitted and pending activities.
- Displays institutional performance indicators.

### 2. Department Management
- Add new university departments.
- View existing department details.
- Edit department information.
- Delete department records.
- Maintain department information centrally.

### 3. Accreditation Criteria Management
- Add accreditation criteria.
- View and manage existing criteria.
- Update criterion information.
- Delete criteria.
- Track criteria compliance status.

### 4. Document Management
- Upload accreditation-related documents.
- Organize and manage uploaded files.
- Maintain supporting documentation for accreditation activities.
- Track document information.

### 5. Reports and Analytics
- Generate institutional accreditation performance reports.
- Display overall institutional performance.
- Show average criteria pass percentage.
- Summarize criteria met and not met.
- Display department statistics and compliance information.
- Provide a printable report that can be saved as PDF.

### 6. Settings
- Configure institution information.
- Update academic year.
- Select the accreditation framework.
- Set submission deadlines.
- Configure institutional performance targets.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Angular | Frontend development |
| TypeScript | Frontend application logic |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| Java | Backend programming |
| Spring Boot | Backend application development |
| MySQL | Database management |
| MySQL Workbench | Database administration |
| Maven | Backend dependency management |
| Visual Studio Code | Development environment |
| Git & GitHub | Version control and source code management |

## 🏗️ System Architecture

The application follows a frontend-backend architecture.

**Frontend – Angular**
- Handles the user interface.
- Displays dashboard, departments, criteria, documents, reports and settings.
- Manages user interactions.

**Backend – Spring Boot**
- Handles application logic.
- Processes frontend requests.
- Manages department, criteria and document-related operations.
- Communicates with the MySQL database.

**Database – MySQL**
- Stores application data.
- Maintains department and accreditation-related information.
- Supports data retrieval and management.

### Application Workflow

1. The user interacts with the Angular frontend.
2. The frontend communicates with the Spring Boot backend.
3. The backend processes the requested operation.
4. The backend interacts with the MySQL database when required.
5. The response is returned to the frontend.
6. The frontend displays the updated information.

## 📂 Project Structure

```text
Smart-University-Accreditation-System/
│
├── README.md
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── dashboard/
│   │   │   ├── departments/
│   │   │   ├── criteria/
│   │   │   ├── documents/
│   │   │   ├── reports/
│   │   │   └── settings/
│   │   │
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── styles.css
│   │
│   ├── public/
│   ├── package.json
│   ├── angular.json
│   └── README.md
│
└── accreditation-backend/
    ├── src/
    │   ├── main/
    │   │   ├── java/
    │   │   │   └── com/smartuniversity/
    │   │   │       └── accreditation_backend/
    │   │   │
    │   │   └── resources/
    │   │       └── application.properties
    │   │
    │   └── test/
    │
    ├── uploads/
    ├── pom.xml
    ├── mvnw
    └── mvnw.cmd
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure the following software is installed:

- Node.js and npm
- Angular CLI
- Java JDK
- Maven
- MySQL Server
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/vxnya0809/Smart-University-Accreditation-System.git
```

Navigate to the project directory:

```bash
cd Smart-University-Accreditation-System
```

### 2. Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the Angular development server:

```bash
ng serve
```

Open the application in your browser:

```text
http://localhost:4200
```

### 3. Backend Setup

Open another terminal and navigate to the backend folder:

```bash
cd accreditation-backend
```

Configure the MySQL database connection in:

```text
src/main/resources/application.properties
```

Update the database URL, username and password according to your local MySQL configuration.

Create the required database in MySQL using the database name configured in the application properties.

Run the Spring Boot application using Maven:

**Windows:**

```bash
mvnw.cmd spring-boot:run
```

Alternatively, if Maven is installed:

```bash
mvn spring-boot:run
```

The backend will start on its configured application port.

**Note:** Ensure MySQL is running and the database connection details are correctly configured before starting the backend.

## 🗄️ Database

The application uses MySQL as its relational database.

Database responsibilities include:

- Storing university department information.
- Managing accreditation criteria.
- Maintaining application-related records.
- Supporting backend data operations.

The database schema and tables are managed through the backend application and MySQL.

## 📸 Application Screenshots

Screenshots of the application will be added here to demonstrate its user interface and functionality.

### Dashboard
<!-- Add dashboard screenshot here -->

### Department Management
<!-- Add departments screenshot here -->

### Accreditation Criteria
<!-- Add criteria screenshot here -->

### Document Management
<!-- Add documents screenshot here -->

### Reports and Analytics
<!-- Add reports screenshot here -->

### Settings
<!-- Add settings screenshot here -->

## 🚀 Future Enhancements

- Implement secure user authentication and role-based access control.
- Add advanced analytics and visual performance charts.
- Introduce automated accreditation document validation.
- Enable notification and reminder systems for submission deadlines.
- Support export of reports in multiple formats.
- Improve document search and filtering capabilities.
- Deploy the application to a cloud platform.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Developing a full-stack web application.
- Building user interfaces using Angular and TypeScript.
- Developing backend services using Java and Spring Boot.
- Connecting a backend application with MySQL.
- Implementing CRUD operations.
- Managing document uploads.
- Working with Git and GitHub.
- Understanding frontend-backend communication.
- Organizing a software project using a modular architecture.

## 👩‍💻 Developer

**Venya Shree M.S.**

BE Computer Science and Engineering (Artificial Intelligence and Machine Learning)

V.S.B College of Engineering Technical Campus

GitHub: https://github.com/vxnya0809

## 📄 License

This project is developed for academic and educational purposes.

---

⭐ If you find this project interesting, feel free to explore the repository and its implementation.

**Smart University Accreditation Management System – Simplifying Accreditation Through Technology.**
