package com.grocery.dto;

import com.grocery.entity.Order;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
    private Long id;
    private String orderNumber;
    private BigDecimal totalAmount;
    private Order.OrderStatus status;
    private Order.PaymentStatus paymentStatus;
    private Order.PaymentMethod paymentMethod;
    private String deliveryAddress;
    private String phoneNumber;
    private String guestName;  // Added for guest orders
    private String guestEmail; // Added for guest orders
    private DeliverySlotResponse deliverySlot;
    private DeliveryGuyResponse deliveryGuy;
    private List<OrderItemResponse> items;
    private LocalDateTime createdAt;
}
