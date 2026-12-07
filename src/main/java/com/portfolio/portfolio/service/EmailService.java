package com.portfolio.portfolio.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Sends portfolio contact form inquiries to the configured recipient email
 * via Spring Boot's JavaMailSender when SMTP credentials are provided.
 */
@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;
    private final String recipient;
    private final String smtpUsername;

    public EmailService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            @Value("${portfolio.contact.recipient:abhishekgoswami9292@gmail.com}") String recipient,
            @Value("${spring.mail.username:}") String smtpUsername) {
        this.mailSender = mailSenderProvider.getIfAvailable();
        this.recipient = recipient;
        this.smtpUsername = smtpUsername == null ? "" : smtpUsername.trim();
    }

    public boolean isSmtpConfigured() {
        return mailSender != null && !smtpUsername.isEmpty();
    }

    /**
     * Attempts to send the inquiry over SMTP.
     *
     * @return true if sent via SMTP, false if SMTP credentials are not configured.
     */
    public boolean sendContactInquiry(String referenceId, String senderName, String senderEmail, String subject, String messageBody) {
        if (!isSmtpConfigured()) {
            log.info("SMTP not configured; logged contact inquiry {} from {} <{}>", referenceId, senderName, senderEmail);
            return false;
        }

        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setFrom(smtpUsername);
        mail.setTo(recipient);
        mail.setReplyTo(senderEmail);
        mail.setSubject("[Portfolio] " + subject + " (" + referenceId + ")");
        mail.setText(String.format(
                "New message from your portfolio website%n%n"
                        + "Reference ID: %s%n"
                        + "From: %s <%s>%n"
                        + "Subject: %s%n%n"
                        + "Message:%n%s%n",
                referenceId, senderName, senderEmail, subject, messageBody));

        mailSender.send(mail);
        log.info("Sent portfolio contact inquiry {} to {} via SMTP", referenceId, recipient);
        return true;
    }
}
