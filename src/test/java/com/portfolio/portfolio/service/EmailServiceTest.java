package com.portfolio.portfolio.service;

import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

class EmailServiceTest {

    @Test
    @SuppressWarnings("unchecked")
    void returnsFalseWhenSmtpUsernameIsMissing() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ObjectProvider<JavaMailSender> provider = mock(ObjectProvider.class);
        when(provider.getIfAvailable()).thenReturn(sender);

        EmailService service = new EmailService(provider, "abhishekgoswami9292@gmail.com", "");
        assertFalse(service.isSmtpConfigured());
        assertFalse(service.sendContactInquiry("MSG-1", "Alice", "alice@example.com", "Hello", "Test body"));
        verifyNoInteractions(sender);
    }

    @Test
    @SuppressWarnings("unchecked")
    void sendsFormattedMailWhenSmtpIsConfigured() {
        JavaMailSender sender = mock(JavaMailSender.class);
        ObjectProvider<JavaMailSender> provider = mock(ObjectProvider.class);
        when(provider.getIfAvailable()).thenReturn(sender);

        EmailService service = new EmailService(provider, "abhishekgoswami9292@gmail.com", "abhishekgoswami9292@gmail.com");
        assertTrue(service.isSmtpConfigured());

        boolean sent = service.sendContactInquiry("MSG-42", "Priya", "priya@company.com", "Backend Role", "Interested in interviewing you.");
        assertTrue(sent);

        ArgumentCaptor<SimpleMailMessage> captor = ArgumentCaptor.forClass(SimpleMailMessage.class);
        verify(sender).send(captor.capture());

        SimpleMailMessage mail = captor.getValue();
        assertNotNull(mail.getTo());
        assertEquals("abhishekgoswami9292@gmail.com", mail.getTo()[0]);
        assertEquals("priya@company.com", mail.getReplyTo());
        assertTrue(mail.getSubject().contains("Backend Role"));
        assertTrue(mail.getText().contains("Interested in interviewing you."));
    }
}
