package com.springai.email;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "${frontend.url}")
public class EmailGeneratorController {
    private final EmailGeneratorService emailGeneratorService;

    public EmailGeneratorController(EmailGeneratorService emailGeneratorService) {
        this.emailGeneratorService = emailGeneratorService;
    }
    @PostMapping("/generateReply")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest email) {
        return ResponseEntity.ok(emailGeneratorService.generateEmailReply(email));
    }
}
