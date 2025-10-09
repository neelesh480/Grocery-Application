package com.grocery.controller;

import com.grocery.dto.DeliverySlotResponse;
import com.grocery.service.DeliverySlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery-slots")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class DeliverySlotController {
    
    private final DeliverySlotService deliverySlotService;
    
    @GetMapping
    public ResponseEntity<List<DeliverySlotResponse>> getAvailableSlots() {
        return ResponseEntity.ok(deliverySlotService.getAvailableSlots());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<DeliverySlotResponse> getSlotById(@PathVariable Long id) {
        return ResponseEntity.ok(deliverySlotService.getSlotById(id));
    }
}

