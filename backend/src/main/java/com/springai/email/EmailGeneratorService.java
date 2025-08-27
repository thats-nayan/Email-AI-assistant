package com.springai.email;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class EmailGeneratorService {
//  Bad practice
//    Not managed by Spring then
//    Better to create a bean in Configuration
//    private final WebClient webClient =  WebClient.create();

    private final WebClient webClient;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public EmailGeneratorService(WebClient webClient) {
        this.webClient = webClient;
    }

    public String generateEmailReply(EmailRequest emailRequest) {
        // 1. Build prompt string with email + tone
        String prompt = """
            You are an AI email assistant. Your task is to generate a reply to the given email.
            The reply must:
            1. Be written in a %s tone.
            2. Stay relevant only to the given email.
            3. Be professional and concise.
            4. Do not add extra details that are not present.
            5. Reply in the same language as the email.

            Email to reply:
            "%s"
            """.formatted(emailRequest.getTone(), emailRequest.getEmailContent());

        // 2. Craft request in correct format
        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(
                                Map.of("text", prompt)   // prompt = your built string
                        ))
                )
        );

        // 3. Do request and get response
        // Use webclient to handle asynchronous non-blocking http responses
        String rawResponse = webClient.post()
                .uri(geminiApiUrl)
                .header("x-goog-api-key", geminiApiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        // 4. Extract response and return it
        return extractResponseContent(rawResponse);
    }

    private String extractResponseContent(String rawResponse) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(rawResponse);

            // Navigate: candidates[0] → content → parts[0] → text

            // Step 4: Return clean reply
            return root.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();        }
        catch (Exception e) {
            throw new RuntimeException("Error generating email reply", e);
        }
    }
}
