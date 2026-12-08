
package com.portfolio.portfolio.service;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.*;
import static org.springframework.test.web.client.response.MockRestResponseCreators.*;

class EmailServiceTest {

    private EmailService createService(
            RestClient.Builder builder,
            String apiKey,
            String senderEmail,
            String recipient
    ) {
        return new EmailService(
                builder,
                apiKey,
                senderEmail,
                "Portfolio Test",
                recipient
        );
    }

    @Test
    void returnsFalseWhenApiKeyIsMissing() {

        RestClient.Builder builder = RestClient.builder();

        EmailService service = createService(
                builder,
                "",
                "sender@example.com",
                "recipient@example.com"
        );

        assertFalse(service.isEmailApiConfigured());

        assertFalse(service.sendContactInquiry(
                "MSG-1",
                "Alice",
                "alice@example.com",
                "Hello",
                "Test message"
        ));
    }

    @Test
    void returnsFalseWhenSenderEmailIsMissing() {

        RestClient.Builder builder = RestClient.builder();

        EmailService service = createService(
                builder,
                "test-api-key",
                "",
                "recipient@example.com"
        );

        assertFalse(service.isEmailApiConfigured());
    }

    @Test
    void sendsEmailSuccessfullyUsingBrevoApi() {

        RestClient.Builder builder = RestClient.builder();

        MockRestServiceServer server =
                MockRestServiceServer.bindTo(builder).build();

        EmailService service = createService(
                builder,
                "test-api-key",
                "sender@example.com",
                "recipient@example.com"
        );

        server.expect(requestTo(
                        "https://api.brevo.com/v3/smtp/email"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(header("api-key", "test-api-key"))
                .andExpect(content().contentTypeCompatibleWith(
                        MediaType.APPLICATION_JSON))
                .andExpect(content().string(org.hamcrest.Matchers.containsString(
                        "Interested in interviewing you.")))
                .andRespond(withSuccess(
                        """
                        {
                            "messageId": "<test-message-id>"
                        }
                        """,
                        MediaType.APPLICATION_JSON
                ));

        assertTrue(service.isEmailApiConfigured());

        boolean sent = service.sendContactInquiry(
                "MSG-42",
                "Priya",
                "priya@company.com",
                "Backend Role",
                "Interested in interviewing you."
        );

        assertTrue(sent);

        server.verify();
    }

    @Test
    void returnsFalseWhenBrevoApiFails() {

        RestClient.Builder builder = RestClient.builder();

        MockRestServiceServer server =
                MockRestServiceServer.bindTo(builder).build();

        EmailService service = createService(
                builder,
                "test-api-key",
                "sender@example.com",
                "recipient@example.com"
        );

        server.expect(requestTo(
                        "https://api.brevo.com/v3/smtp/email"))
                .andRespond(withServerError());

        assertFalse(service.sendContactInquiry(
                "MSG-99",
                "Alice",
                "alice@example.com",
                "Test",
                "Testing API failure"
        ));

        server.verify();
    }
}
