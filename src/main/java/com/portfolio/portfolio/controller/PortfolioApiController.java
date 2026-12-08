package com.portfolio.portfolio.controller;

import com.portfolio.portfolio.lexer.Lexer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.portfolio.portfolio.lexer.LexerException;
import com.portfolio.portfolio.lexer.Token;
import com.portfolio.portfolio.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

    private static final Logger log =
            LoggerFactory.getLogger(PortfolioApiController.class);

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
                "emailApiConfigured", emailService.isEmailApiConfigured(),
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
    public ResponseEntity<Map<String, Object>> submitContact(
            @RequestBody(required = false) ContactRequest request) {

        // Validate request
        if (request == null ||
                isBlank(request.name()) ||
                isBlank(request.email()) ||
                isBlank(request.message())) {

            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "ok", false,
                    "error", "Name, email, and message are required."
            ));
        }

        // Validate email
        String email = request.email().trim();

        if (!email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "ok", false,
                    "error", "Please enter a valid email address."
            ));
        }

        // Create submission
        String id = "MSG-" + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();

        String subject = isBlank(request.subject())
                ? "Portfolio Inquiry"
                : request.subject().trim();

        ContactSubmission entry = new ContactSubmission(
                id,
                request.name().trim(),
                email,
                subject,
                request.message().trim(),
                Instant.now()
        );

        submissions.add(entry);

        // Send email using Brevo API
        boolean sentViaBrevo = false;

        try {
            sentViaBrevo = emailService.sendContactInquiry(
                    id,
                    entry.name(),
                    entry.email(),
                    entry.subject(),
                    entry.message()
            );

        } catch (Exception ex) {
            // Do not expose internal API errors to visitors
            log.error("Email API failed for inquiry {}: {}", id, ex.getMessage());
        }

        // Return truthful response
        if (sentViaBrevo) {
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "ok", true,
                    "referenceId", id,
                    "receivedAt", entry.receivedAt().toString(),
                    "deliveredVia", "brevo",
                    "emailApiConfigured", emailService.isEmailApiConfigured(),
                    "message", "Your message has been accepted for email delivery."
            ));
        }

        return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(Map.of(
                "ok", false,
                "referenceId", id,
                "receivedAt", entry.receivedAt().toString(),
                "deliveredVia", "failed",
                "emailApiConfigured", emailService.isEmailApiConfigured(),
                "message", "We received your request, but could not send your email. Please try again later."
        ));
    }


    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
