package com.portfolio.portfolio.controller;

import com.portfolio.portfolio.lexer.Lexer;
import com.portfolio.portfolio.lexer.LexerException;
import com.portfolio.portfolio.lexer.Token;
import com.portfolio.portfolio.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.lang.management.ManagementFactory;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * REST API controller powering the interactive portfolio workbench:
 * health diagnostics, resume profile payload, live Java Lexical Analyzer,
 * and contact inquiry intake.
 */
@RestController
@RequestMapping("/api")
public class PortfolioApiController {

    private final List<ContactSubmission> submissions = new CopyOnWriteArrayList<>();
    private final EmailService emailService;

    public PortfolioApiController(EmailService emailService) {
        this.emailService = emailService;
    }

    public record LexerRequest(String source) {}

    public record LexerError(String message, int line, int column) {}

    public record LexerResponse(List<Token> tokens, LexerError error, String engine) {}

    public record ContactRequest(String name, String email, String subject, String message) {}

    public record ContactSubmission(String id, String name, String email, String subject, String message, Instant receivedAt) {}

    @GetMapping("/health")
    public Map<String, Object> health() {
        long uptimeMs = ManagementFactory.getRuntimeMXBean().getUptime();
        return Map.of(
                "status", "UP",
                "service", "Abhishek Kumar Giri — Backend Portfolio",
                "javaVersion", System.getProperty("java.version"),
                "framework", "Spring Boot WebMVC",
                "smtpConfigured", emailService.isSmtpConfigured(),
                "uptimeSeconds", uptimeMs / 1000.0,
                "timestamp", Instant.now().toString()
        );
    }

    @GetMapping("/profile")
    public Map<String, Object> profile() {
        return Map.of(
                "name", "Abhishek Kumar Giri",
                "title", "Java Backend Developer | Computer Science & Engineering Undergraduate",
                "location", "Greater Noida, Uttar Pradesh, India",
                "email", "abhishekgoswami9292@gmail.com",
                "phone", "+91-8603391582",
                "github", "https://github.com/abhi123-alt",
                "linkedin", "https://www.linkedin.com/in/atith-abhishek-06bb51225",
                "codingProfiles", Map.of(
                        "leetcode", "https://leetcode.com/u/Pathdeveloper/",
                        "codeforces", "https://codeforces.com/profile/Pathdeveloper",
                        "codechef", "https://www.codechef.com/users/glbitm_287"
                ),
                "education", Map.of(
                        "degree", "B.Tech, Computer Science & Engineering",
                        "institution", "GL Bajaj Institute of Technology & Management",
                        "cgpa", "8.0075/10"
                ),
                "highlights", List.of(
                        "800+ DSA Questions Solved",
                        "Founder @ Tripnova (Pre-launch)",
                        "Selected for GSSoC 2026",
                        "1,000+ Users / 300+ Concurrent on StudyTrack"
                )
        );
    }

    @PostMapping("/lexer")
    public ResponseEntity<LexerResponse> tokenize(@RequestBody(required = false) LexerRequest request) {
        String source = request == null || request.source() == null ? "" : request.source();
        if (source.length() > 8000) {
            return ResponseEntity.badRequest().body(new LexerResponse(
                    List.of(),
                    new LexerError("Input exceeds 8,000 character sandbox limit", 1, 1),
                    "Java 25 Spring Boot Backend"
            ));
        }
        try {
            List<Token> tokens = new Lexer(source).tokenize();
            return ResponseEntity.ok(new LexerResponse(tokens, null, "Java 25 Spring Boot Backend"));
        } catch (LexerException ex) {
            return ResponseEntity.ok(new LexerResponse(
                    List.of(),
                    new LexerError(ex.getMessage(), ex.getLine(), ex.getColumn()),
                    "Java 25 Spring Boot Backend"
            ));
        }
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, Object>> submitContact(@RequestBody(required = false) ContactRequest request) {
        if (request == null || isBlank(request.name()) || isBlank(request.email()) || isBlank(request.message())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "ok", false,
                    "error", "Name, email, and message are required."
            ));
        }
        String email = request.email().trim();
        if (!email.contains("@") || !email.contains(".")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "ok", false,
                    "error", "Please enter a valid email address."
            ));
        }

        String id = "MSG-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        String subject = isBlank(request.subject()) ? "Portfolio Inquiry" : request.subject().trim();
        ContactSubmission entry = new ContactSubmission(
                id,
                request.name().trim(),
                email,
                subject,
                request.message().trim(),
                Instant.now()
        );
        submissions.add(entry);

        boolean sentViaSmtp = false;
        String deliveryNote = "SMTP credentials not configured on server; queued in memory.";
        try {
            sentViaSmtp = emailService.sendContactInquiry(
                    id,
                    entry.name(),
                    entry.email(),
                    entry.subject(),
                    entry.message()
            );
            if (sentViaSmtp) {
                deliveryNote = "Email delivered directly to Abhishek's inbox via SMTP.";
            }
        } catch (MailException ex) {
            deliveryNote = "SMTP delivery failed (" + ex.getMostSpecificCause().getMessage() + ").";
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "ok", true,
                "referenceId", id,
                "receivedAt", entry.receivedAt().toString(),
                "deliveredVia", sentViaSmtp ? "smtp" : "logged",
                "smtpConfigured", emailService.isSmtpConfigured(),
                "message", deliveryNote
        ));
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
