
package com.portfolio.portfolio.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;

@Service
public class EmailService {

    private static final Logger log =
            LoggerFactory.getLogger(EmailService.class);

    private final RestClient restClient;
    private final String apiKey;
    private final String senderEmail;
    private final String senderName;
    private final String recipient;

    public EmailService(
            RestClient.Builder builder,
            @Value("${brevo.api.key:}") String apiKey,
            @Value("${brevo.sender.email:}") String senderEmail,
            @Value("${brevo.sender.name:Portfolio Contact}") String senderName,
            @Value("${portfolio.contact.recipient}") String recipient
    ) {
        this.restClient = builder
                .baseUrl("https://api.brevo.com/v3")
                .build();

        this.apiKey = apiKey;
        this.senderEmail = senderEmail;
        this.senderName = senderName;
        this.recipient = recipient;
    }

    public boolean isSmtpConfigured() {
        // Kept temporarily for compatibility with your existing health API.
        return isEmailApiConfigured();
    }

    public boolean isEmailApiConfigured() {
        return apiKey != null && !apiKey.isBlank()
                && senderEmail != null && !senderEmail.isBlank()
                && recipient != null && !recipient.isBlank();
    }

    public boolean sendContactInquiry(
            String id,
            String name,
            String senderEmailAddress,
            String subject,
            String message
    ) {
        if (!isEmailApiConfigured()) {
            log.error("Brevo configuration is missing.");
            return false;
        }

        String emailBody = """
                New portfolio contact inquiry

                Reference: %s

                Name: %s
                Email: %s
                Subject: %s

                Message:
                %s
                """.formatted(
                id, name, senderEmailAddress, subject, message
        );

        Map<String, Object> payload = Map.of(
                "sender", Map.of(
                        "name", senderName,
                        "email", this.senderEmail
                ),
                "to", List.of(
                        Map.of("email", recipient)
                ),
                "replyTo", Map.of(
                        "email", senderEmailAddress,
                        "name", name
                ),
                "subject", "[Portfolio] " + subject,
                "textContent", emailBody
        );

        try {
            Map response = restClient.post()
                    .uri("/smtp/email")
                    .header("api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(payload)
                    .retrieve()
                    .body(Map.class);

            if (response == null || response.get("messageId") == null) {
                log.error("Brevo returned no message ID for inquiry {}", id);
                return false;
            }

            log.info("Brevo accepted inquiry {}. Message ID: {}",
                    id, response.get("messageId"));

            return true;

        } catch (RestClientException ex) {
            log.error("Brevo API request failed for inquiry {}: {}",
                    id, ex.getMessage());
            return false;
        }
    }
}
