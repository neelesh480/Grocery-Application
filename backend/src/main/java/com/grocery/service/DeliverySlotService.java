package com.grocery.service;

import com.grocery.dto.DeliverySlotResponse;
import com.grocery.entity.DeliverySlot;
import com.grocery.repository.DeliverySlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DeliverySlotService {
    
    private final DeliverySlotRepository deliverySlotRepository;
    
    public List<DeliverySlotResponse> getAvailableSlots() {
        LocalDate today = LocalDate.now();
        return deliverySlotRepository.findAvailableSlots(today).stream()
                .map(this::mapToDeliverySlotResponse)
                .collect(Collectors.toList());
    }
    
    public DeliverySlotResponse getSlotById(Long id) {
        DeliverySlot slot = deliverySlotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Delivery slot not found with id: " + id));
        return mapToDeliverySlotResponse(slot);
    }
    
    @Transactional
    public void reserveSlot(Long slotId) {
        DeliverySlot slot = deliverySlotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Delivery slot not found"));
        
        if (!slot.hasCapacity()) {
            throw new RuntimeException("Delivery slot is full");
        }
        
        slot.setCurrentOrders(slot.getCurrentOrders() + 1);
        deliverySlotRepository.save(slot);
    }
    
    private DeliverySlotResponse mapToDeliverySlotResponse(DeliverySlot slot) {
        DeliverySlotResponse response = new DeliverySlotResponse();
        response.setId(slot.getId());
        response.setDeliveryDate(slot.getDeliveryDate());
        response.setStartTime(slot.getStartTime());
        response.setEndTime(slot.getEndTime());
        response.setAvailableSlots(slot.getMaxOrders() - slot.getCurrentOrders());
        response.setIsAvailable(slot.getIsAvailable() && slot.hasCapacity());
        return response;
    }
}

