package com.grocery.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeliverySlotResponse {
    private Long id;
    private LocalDate deliveryDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private Integer availableSlots;
    private Boolean isAvailable;
}

