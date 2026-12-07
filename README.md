# Abhishek Kumar Giri — Interactive Java Backend Portfolio

An interactive, responsive developer portfolio built with **Spring Boot (Java 25)** and **vanilla HTML/CSS/JavaScript**, designed to showcase backend engineering work, compiler design, and full-stack architecture rather than a static resume page.

It works both as a **live Spring Boot WebMVC application** and as a **zero-sleep static site** (such as on Cloudflare Pages or GitHub Pages) via built-in client-side fallbacks.

---

## Features

- **Live API Inspector (`GET /api/profile`, `GET /api/health`, Stack Summary):** Inspect structured JSON responses straight from Spring Boot (with automatic static JSON fallback).
- **Live Java Lexical Analyzer Sandbox:** Interactive tokenizer modeled after my custom Java Lexical Analyzer (`Lexer`, `Token`, `TokenType`, `LexerException`) supporting keywords, identifiers, integer/string literals, 1-character lookahead operators, comments, line/column coordinates, and error reporting. Runs on `POST /api/lexer` when Spring Boot is live, or via an identical JavaScript mirror in static mode.
- **StudyTrack 3-Level RBAC Simulator:** Switch between `Super Admin`, `Semi Admin`, and `Student / User` to preview role-isolated JSP views, `HttpSession` authorization scopes, the HikariCP + Neon PostgreSQL request pipeline, and allow/deny permissions.
- **Interactive Developer Console (`Ctrl + K`):** Terminal modal supporting `help`, `whoami`, `projects`, `skills`, `experience`, `certs`, `health`, `lexer <code>`, `goto <section>`, `theme`, and `clear`.
- **Architecture Deep-Dive Modals & Filterable Skills Matrix:** Category filters and search across Java, Spring ecosystem, databases, DevOps tools, and cloud/AI certifications.
- **Responsive Design & Theme Toggle:** Light/dark theme switcher, mobile navigation drawer, and responsive layouts across phones, tablets, and laptops.
- **Real Email Delivery:** Supports direct SMTP delivery via Spring Boot (`spring-boot-starter-mail`), automatic FormSubmit HTTPS relay on static hosting, and a pre-filled `Open Email App` (`mailto:`) option.

---

## Tech Stack

- **Backend:** Java 25, Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `spring-boot-starter-mail`), Apache Tomcat
- **Build & Test:** Gradle (`9.9.3` wrapper), JUnit 5, Mockito
- **Frontend:** Semantic HTML5, Modern CSS3 (Custom Properties, Grid/Flexbox, `<dialog>`), Vanilla JavaScript

---

## Project Structure

```text
Portfolio/
├── build.gradle
├── src/
│   ├── main/
│   │   ├── java/com/portfolio/portfolio/
│   │   │   ├── PortfolioApplication.java
│   │   │   ├── ServletInitializer.java
│   │   │   ├── controller/PortfolioApiController.java
│   │   │   ├── lexer/
│   │   │   │   ├── Lexer.java
│   │   │   │   ├── LexerException.java
│   │   │   │   ├── Token.java
│   │   │   │   └── TokenType.java
│   │   │   └── service/EmailService.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── styles.css
│   │           ├── app.js
│   │           └── images/abhishek-profile.jpg
│   └── test/java/com/portfolio/portfolio/
│       ├── PortfolioApplicationTests.java
│       ├── controller/PortfolioApiControllerTest.java
│       ├── lexer/LexerTest.java
│       └── service/EmailServiceTest.java
```

---

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service status, Java version, SMTP status, and uptime |
| `GET` | `/api/profile` | Profile metadata, education, highlights, and coding profile URLs |
| `POST` | `/api/lexer` | Tokenizes source code via the Java `Lexer` and returns tokens or `LexerException` details |
| `POST` | `/api/contact` | Validates contact form submissions and sends via SMTP when configured |

---

## Running Locally (Spring Boot)

### 1. Start the Application
```powershell
.\gradlew.bat bootRun
```
If port `8080` is already in use, specify another port:
```powershell
.\gradlew.bat bootRun --args="--server.port=8085"
```
Then open `http://localhost:8080` (or `http://localhost:8085`).

### 2. Enable Direct Gmail SMTP (Optional)
To send contact form messages directly through Gmail SMTP from Spring Boot, set `MAIL_USERNAME` and a 16-character Google App Password in `MAIL_PASSWORD`:
```powershell
$env:MAIL_USERNAME="abhishekgoswami9292@gmail.com"
$env:MAIL_PASSWORD="your-16-char-app-password"
.\gradlew.bat bootRun --args="--server.port=8085"
```

### 3. Run Tests
```powershell
.\gradlew.bat test
```

---

## Deploying to Cloudflare Pages (Zero-Sleep Static Hosting)

1. Connect this repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Set **Framework preset** to `None`.
3. Leave **Build command** empty.
4. Set **Build output directory** to `src/main/resources/static`.
5. Deploy, then submit one test message on your live `*.pages.dev` URL and click the one-time **FormSubmit** activation link sent to `abhishekgoswami9292@gmail.com`.

---

## Connect

- **Email:** abhishekgoswami9292@gmail.com
- **GitHub:** [github.com/abhi123-alt](https://github.com/abhi123-alt)
- **LinkedIn:** [linkedin.com/in/atith-abhishek-06bb51225](https://www.linkedin.com/in/atith-abhishek-06bb51225)
- **LeetCode:** [leetcode.com/u/Pathdeveloper](https://leetcode.com/u/Pathdeveloper/)
- **Codeforces:** [codeforces.com/profile/Pathdeveloper](https://codeforces.com/profile/Pathdeveloper)
- **CodeChef:** [codechef.com/users/glbitm_287](https://www.codechef.com/users/glbitm_287)
