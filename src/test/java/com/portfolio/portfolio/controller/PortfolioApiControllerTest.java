
package com.portfolio.portfolio.controller;

import com.portfolio.portfolio.service.EmailService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@SpringBootTest
class PortfolioApiControllerTest {

    @Autowired
    private PortfolioApiController controller;

    @MockitoBean
    private EmailService emailService;

    @Test
    void healthAndProfileEndpointsReturnExpectedMetadata() {

        when(emailService.isEmailApiConfigured()).thenReturn(true);

        Map<String, Object> health = controller.health();

        assertEquals("UP", health.get("status"));
        assertEquals(true, health.get("emailApiConfigured"));

        Map<String, Object> profile = controller.profile();

        assertEquals("Abhishek Kumar Giri", profile.get("name"));
        assertNotNull(profile.get("codingProfiles"));
    }

    @Test
    void lexerEndpointTokenizesValidAndReportsErrorsForInvalidCode() {

        ResponseEntity<PortfolioApiController.LexerResponse> okRes =
                controller.tokenize(
                        new PortfolioApiController.LexerRequest("int a = 10;")
                );

        assertEquals(HttpStatus.OK, okRes.getStatusCode());
        assertNotNull(okRes.getBody());
        assertNull(okRes.getBody().error());
        assertTrue(okRes.getBody().tokens().size() >= 5);

        ResponseEntity<PortfolioApiController.LexerResponse> errRes =
                controller.tokenize(
                        new PortfolioApiController.LexerRequest("int a = \"oops")
                );

        assertEquals(HttpStatus.OK, errRes.getStatusCode());
        assertNotNull(errRes.getBody());
        assertNotNull(errRes.getBody().error());
    }

    @Test
    void contactEndpointValidatesAndSendsThroughBrevo() {

        // Invalid request should not call Brevo
        ResponseEntity<Map<String, Object>> bad =
                controller.submitContact(
                        new PortfolioApiController.ContactRequest(
                                "", "bad", "", ""
                        )
                );

        assertEquals(HttpStatus.BAD_REQUEST, bad.getStatusCode());

        verifyNoInteractions(emailService);

        // Mock successful Brevo API response
        when(emailService.sendContactInquiry(
                anyString(),
                anyString(),
                anyString(),
                anyString(),
                anyString()
        )).thenReturn(true);

        when(emailService.isEmailApiConfigured()).thenReturn(true);

        ResponseEntity<Map<String, Object>> created =
                controller.submitContact(
                        new PortfolioApiController.ContactRequest(
                                "Recruiter",
                                "recruiter@example.com",
                                "Backend Role",
                                "Let's connect!"
                        )
                );

        assertEquals(HttpStatus.CREATED, created.getStatusCode());
        assertNotNull(created.getBody());
        assertEquals(Boolean.TRUE, created.getBody().get("ok"));
        assertEquals("brevo", created.getBody().get("deliveredVia"));
        assertEquals(
                Boolean.TRUE,
                created.getBody().get("emailApiConfigured")
        );

        verify(emailService, times(1)).sendContactInquiry(
                anyString(),
                eq("Recruiter"),
                eq("recruiter@example.com"),
                eq("Backend Role"),
                eq("Let's connect!")
        );
    }

    @Test
    void contactEndpointReturnsBadGatewayWhenBrevoFails() {

        when(emailService.isEmailApiConfigured()).thenReturn(true);

        when(emailService.sendContactInquiry(
                anyString(),
                anyString(),
                anyString(),
                anyString(),
                anyString()
        )).thenReturn(false);

        ResponseEntity<Map<String, Object>> response =
                controller.submitContact(
                        new PortfolioApiController.ContactRequest(
                                "Recruiter",
                                "recruiter@example.com",
                                "Backend Role",
                                "Let's connect!"
                        )
                );

        assertEquals(HttpStatus.BAD_GATEWAY, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(Boolean.FALSE, response.getBody().get("ok"));
        assertEquals("failed", response.getBody().get("deliveredVia"));
    }
}
