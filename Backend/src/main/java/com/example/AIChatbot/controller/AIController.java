package com.example.AIChatbot.controller;

import com.example.AIChatbot.services.AIService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

@RestController
@RequestMapping("/ai")
@CrossOrigin(origins = "*")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/{prompt}")
    public String getResponse(@PathVariable String prompt) {
        return aiService.getResponse(prompt);
    }

//    @GetMapping(value = "/{prompt}", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
//    public SseEmitter streamResponse(@PathVariable String prompt) throws IOException {
//        SseEmitter emitter = new SseEmitter();
//
//        new Thread(() -> {
//            try {
//                URL url = new URL("http://localhost:11434/api/generate");
//
//                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//                conn.setRequestMethod("POST");
//                conn.setDoOutput(true);
//                conn.setRequestProperty("Content-Type", "application/json");
//
//                String body = "{ \"model\": \"gemma:2b\", \"prompt\": \"" + prompt + "\", \"stream\": true }";
//                conn.getOutputStream().write(body.getBytes());
//
//                BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
//                String line;
//
//                while ((line = reader.readLine()) != null) {
//                    emitter.send(line);   // send each chunk to frontend
//                }
//
//                emitter.complete();
//            } catch (Exception e) {
//                emitter.completeWithError(e);
//            }
//        }).start();
//
//        return emitter;
//    }
}

