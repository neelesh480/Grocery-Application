package com.grocery.dto;

import com.grocery.entity.Order;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    
    @NotEmpty(message = "Cart items cannot be empty")
    private List<CartItemRequest> items;
    
    @NotNull(message = "Delivery slot is required")
    private Long deliverySlotId;
    
    @NotBlank(message = "Delivery address is required")
    private String deliveryAddress;
    
    @NotBlank(message = "Phone number is required")
    private String phoneNumber;
    
    @NotNull(message = "Payment method is required")
    private Order.PaymentMethod paymentMethod;
}

