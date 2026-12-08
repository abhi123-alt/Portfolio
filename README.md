# 🚀 Abhishek Kumar Giri | Interactive Java Backend Portfolio

> A modern, interactive developer portfolio built with **Spring Boot**, **Java**, and **Vanilla JavaScript** that goes beyond a traditional portfolio website by demonstrating real backend engineering, compiler design, REST API development, and role-based system architecture.

![Java](https://img.shields.io/badge/Java-25-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.x-green)
![Gradle](https://img.shields.io/badge/Gradle-Build-blue)
![License](https://img.shields.io/badge/License-MIT-purple)

---

## 🌟 Overview

This project is not just a personal portfolio.

It is an interactive software engineering showcase designed to highlight my expertise in:

- Backend Development
- REST API Design
- Spring Boot Architecture
- Object-Oriented Programming
- Compiler Design Fundamentals
- Role-Based Access Control (RBAC)
- Frontend Development
- Software Testing

The application combines a responsive user interface with real backend services to provide visitors with hands-on demonstrations of my technical skills.

---

## ✨ Key Features

### 🔍 Live API Inspector

Explore backend endpoints directly from the portfolio.

#### Endpoints

```http
GET /api/profile
GET /api/health
POST /api/contact
POST /api/lexer
```

Demonstrates:

- RESTful API Development
- Spring MVC
- JSON Serialization
- Request Validation
- Error Handling

---

### 🧠 Java Lexical Analyzer Playground

A custom-built lexical analyzer based on compiler design concepts.

Users can write Java-like code and watch it get tokenized in real time.

#### Supported Tokens

- Keywords
- Identifiers
- Integer Literals
- String Literals
- Operators
- Separators
- Comments

#### Additional Features

- Line & Column Tracking
- Syntax Error Detection
- Custom Exception Handling
- Interactive UI

Inspired by traditional compiler frontends.

---

### 🔐 StudyTrack RBAC Simulator

A role-based access control simulator demonstrating authorization principles used in enterprise applications.

#### Roles

- Super Admin
- Semi Admin
- Student/User

#### Demonstrates

- Access Control
- Session Management
- Authorization Logic
- Role Isolation
- Dashboard Permissions

---

### 💻 Developer Command Console

Launch using:

```text
Ctrl + K
```

Supported commands:

```bash
help
whoami
projects
skills
experience
certs
health
theme
clear
goto <section>
lexer <code>
```

Provides a terminal-inspired experience for developers visiting the portfolio.

---

### 📨 Contact System

Supports multiple communication methods:

- Spring Boot SMTP Mail Sender
- FormSubmit Integration
- Pre-filled Email Client Launch

Built with validation and fallback handling.

---

### 🌙 Responsive UI

Features:

- Mobile Friendly Design
- Light/Dark Theme Toggle
- Smooth Animations
- Responsive Navigation
- Modern Layouts

Works seamlessly across:

- Mobile Devices
- Tablets
- Laptops
- Desktops

---

## 🛠️ Tech Stack

### Backend

- Java 25
- Spring Boot
- Spring MVC
- REST APIs
- Java Mail Sender
- Apache Tomcat

### Frontend

- HTML5
- CSS3
- JavaScript (ES6+)

### Build Tools

- Gradle
- Gradle Wrapper

### Testing

- JUnit 5
- Mockito

### Version Control

- Git
- GitHub

---

## 📂 Project Structure

```text
Portfolio
├── build.gradle
├── settings.gradle
├── gradlew
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com.portfolio.portfolio
│   │   │       ├── PortfolioApplication.java
│   │   │       ├── ServletInitializer.java
│   │   │       ├── controller
│   │   │       ├── lexer
│   │   │       └── service
│   │   └── resources
│   │       ├── application.properties
│   │       └── static
│   └── test
└── README.md
```

---

## 🏗️ Architecture

```text
              ┌─────────────────────┐
              │     Frontend UI      │
              │ HTML • CSS • JS      │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │ Spring MVC Layer    │
              │ Controllers         │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │ Service Layer       │
              │ Business Logic      │
              └──────────┬──────────┘
                         │
            ┌────────────┴────────────┐
            ▼                         ▼
   Lexer Engine               Mail Service
```

---

## 🚀 Running Locally

### Clone Repository

```bash
git clone https://github.com/abhi123-alt/Portfolio.git
cd Portfolio
```

### Start Application

Windows:

```bash
.\gradlew.bat bootRun
```

Linux/Mac:

```bash
./gradlew bootRun
```

Application will start at:

```text
http://localhost:8080
```

---

## 🧪 Running Tests

```bash
./gradlew test
```

or

```bash
.\gradlew.bat test
```

---

## 📡 API Reference

### Health Check

```http
GET /api/health
```

Returns:

```json
{
  "status": "UP"
}
```

---

### Profile Information

```http
GET /api/profile
```

Returns developer profile data.

---

### Lexer Endpoint

```http
POST /api/lexer
```

Tokenizes source code and returns generated tokens.

---

### Contact Endpoint

```http
POST /api/contact
```

Processes contact form submissions.

---

## 🎯 Skills Demonstrated

### Programming

- Java
- JavaScript
- SQL

### Frameworks

- Spring Boot
- Spring MVC

### Computer Science

- Data Structures & Algorithms
- Object-Oriented Programming
- Compiler Design
- Operating Systems
- DBMS

### Development

- REST APIs
- Backend Architecture
- Responsive Web Design
- Software Testing

### Tools

- Git
- GitHub
- Gradle
- IntelliJ IDEA
- VS Code

---

## 🎓 Education

### GL Bajaj Institute of Technology & Management

**Bachelor of Technology (Computer Science & Engineering)**

- CGPA: **8.00+**
- Strong Academic Performance
- No Active Backlogs

---

## 💻 Competitive Programming

### LeetCode

https://leetcode.com/u/Pathdeveloper/

### Codeforces

https://codeforces.com/profile/Pathdeveloper

### CodeChef

https://www.codechef.com/users/glbitm_287

---

## 🔗 Connect With Me

### GitHub

https://github.com/abhi123-alt

### LinkedIn

https://www.linkedin.com/in/atith-abhishek-06bb51225

### Email

abhishekgoswami9292@gmail.com

---

## 👨‍💻 About Me

I am a Computer Science undergraduate passionate about building scalable backend applications using Java and Spring Boot.

My interests include:

- Backend Engineering
- System Design
- Software Architecture
- Cloud Technologies
- Data Structures & Algorithms
- Compiler Design
- Full Stack Development

I enjoy solving complex problems, building practical software, and continuously learning modern technologies.

---

## ⭐ Support

If you found this project useful or interesting, consider giving it a star.

```text
⭐ Star the repository
🍴 Fork the project
🤝 Connect with me on LinkedIn
```

---

Made with ❤️ by **Abhishek Kumar Giri**
