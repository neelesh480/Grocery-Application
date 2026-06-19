package com.grocery.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant; // Changed from LocalDateTime
// import com.fasterxml.jackson.annotation.JsonFormat; // No longer needed for Instant

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessage {
    private String sender;
    private String content;

    // @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS") // Removed, Instant handles ISO format
    private Instant timestamp; // Changed to Instant

    private MessageType type;

    public enum MessageType {
        CHAT, JOIN, LEAVE
    }
}
