package com.example.AIChatbot;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class AiChatbotApplication {

	public static void main(String[] args) {

        SpringApplication.run(AiChatbotApplication.class, args);
        System.out.println("Hi Vinay");
	}

    @Bean
    public ChatClient chatClient(OllamaChatModel model) {
        return ChatClient.builder(model).build();
    }

}
