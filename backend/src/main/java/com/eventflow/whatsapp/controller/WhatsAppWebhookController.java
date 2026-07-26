package com.eventflow.whatsapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Value;
import java.util.Map;

@RestController
@RequestMapping("/api/webhook/whatsapp")
public class WhatsAppWebhookController {

    @Value("${app.whatsapp.webhook-verify-token}")
    private String verifyToken;

    // Webhook verification endpoint used by Meta
    @GetMapping
    public ResponseEntity<String> verifyWebhook(
            @RequestParam("hub.mode") String mode,
            @RequestParam("hub.verify_token") String token,
            @RequestParam("hub.challenge") String challenge) {
        
        if ("subscribe".equals(mode) && verifyToken.equals(token)) {
            return ResponseEntity.ok(challenge);
        }
        return ResponseEntity.status(403).build();
    }

    // Endpoint to receive incoming messages
    @PostMapping
    public ResponseEntity<Void> receiveMessage(@RequestBody Map<String, Object> payload) {
        // Log payload and process via WhatsAppService -> AIService -> Save to DB
        System.out.println("Received message payload: " + payload);
        
        // TODO: Extract message details (From, body, type)
        // TODO: Check if Customer exists, else CREATE
        // TODO: Pass to IntentClassification AI
        // TODO: Generate Response & Send back via WhatsApp API
        
        return ResponseEntity.ok().build(); // Meta requires 200 OK immediately
    }
}
