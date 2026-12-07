package com.portfolio.portfolio.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class PortfolioApiControllerTest {

    @Autowired
    private PortfolioApiController controller;

    @Test
    void healthAndProfileEndpointsReturnExpectedMetadata() {
        Map<String, Object> health = controller.health();
        assertEquals("UP", health.get("status"));

        Map<String, Object> profile = controller.profile();
        assertEquals("Abhishek Kumar Giri", profile.get("name"));
        assertNotNull(profile.get("codingProfiles"));
    }

    @Test
    void lexerEndpointTokenizesValidAndReportsErrorsForInvalidCode() {
        ResponseEntity<PortfolioApiController.LexerResponse> okRes =
                controller.tokenize(new PortfolioApiController.LexerRequest("int a = 10;"));
        assertEquals(HttpStatus.OK, okRes.getStatusCode());
        assertNotNull(okRes.getBody());
        assertNull(okRes.getBody().error());
        assertTrue(okRes.getBody().tokens().size() >= 5);

        ResponseEntity<PortfolioApiController.LexerResponse> errRes =
                controller.tokenize(new PortfolioApiController.LexerRequest("int a = \"oops"));
        assertEquals(HttpStatus.OK, errRes.getStatusCode());
        assertNotNull(errRes.getBody());
        assertNotNull(errRes.getBody().error());
    }

    @Test
    void contactEndpointValidatesAndLogsSubmissions() {
        ResponseEntity<Map<String, Object>> bad =
                controller.submitContact(new PortfolioApiController.ContactRequest("", "bad", "", ""));
        assertEquals(HttpStatus.BAD_REQUEST, bad.getStatusCode());

        ResponseEntity<Map<String, Object>> created =
                controller.submitContact(new PortfolioApiController.ContactRequest(
                        "Recruiter", "recruiter@example.com", "Backend Role", "Let's connect!"));
        assertEquals(HttpStatus.CREATED, created.getStatusCode());
        assertNotNull(created.getBody());
        assertEquals(Boolean.TRUE, created.getBody().get("ok"));
        assertEquals("logged", created.getBody().get("deliveredVia"));
        assertEquals(Boolean.FALSE, created.getBody().get("smtpConfigured"));
    }
}
