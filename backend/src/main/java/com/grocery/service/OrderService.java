package com.grocery.service;

import com.grocery.dto.*;
import com.grocery.entity.*;
import com.grocery.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final DeliverySlotRepository deliverySlotRepository;
    private final DeliverySlotService deliverySlotService;
    private final DeliveryGuyRepository deliveryGuyRepository;
    
    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        // Get current user
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Get delivery slot
        DeliverySlot deliverySlot = deliverySlotRepository.findById(request.getDeliverySlotId())
                .orElseThrow(() -> new RuntimeException("Delivery slot not found"));
        
        if (!deliverySlot.hasCapacity()) {
            throw new RuntimeException("Selected delivery slot is full");
        }
        
        // Create order
        Order order = new Order();
        order.setOrderNumber(generateOrderNumber());
        order.setUser(user);
        order.setDeliverySlot(deliverySlot);
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setPhoneNumber(request.getPhoneNumber());
        order.setPaymentMethod(request.getPaymentMethod());
        order.setStatus(Order.OrderStatus.PENDING);
        order.setPaymentStatus(Order.PaymentStatus.PENDING);
        
        // Calculate total and create order items
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (CartItemRequest item : request.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + item.getProductId()));
            
            // Check stock
            if (product.getStockQuantity() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product: " + product.getName());
            }
            
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(item.getQuantity());
            orderItem.setPrice(product.getPrice());
            orderItem.calculateSubtotal();
            
            order.getOrderItems().add(orderItem);
            totalAmount = totalAmount.add(orderItem.getSubtotal());
            
            // Update stock
            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());
            productRepository.save(product);
        }
        
        order.setTotalAmount(totalAmount);
        
        // Reserve delivery slot
        deliverySlotService.reserveSlot(deliverySlot.getId());
        
        // Save order
        Order savedOrder = orderRepository.save(order);
        
        return mapToOrderResponse(savedOrder);
    }
    
    @Transactional(readOnly = true)
    public List<OrderResponse> getUserOrders() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(this::mapToOrderResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        
        // Verify user owns this order
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!order.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized access to order");
        }
        
        return mapToOrderResponse(order);
    }
    
    @Transactional
    public OrderResponse processPayment(Long orderId, String transactionId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setPaymentStatus(Order.PaymentStatus.COMPLETED);
        order.setPaymentTransactionId(transactionId);
        order.setStatus(Order.OrderStatus.CONFIRMED);

        // Assign a random delivery guy
        DeliveryGuy deliveryGuy = deliveryGuyRepository.findRandomDeliveryGuy();
        order.setDeliveryGuy(deliveryGuy);
        
        Order savedOrder = orderRepository.save(order);
        return mapToOrderResponse(savedOrder);
    }
    
    private String generateOrderNumber() {
        return "ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
    
    private OrderResponse mapToOrderResponse(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setOrderNumber(order.getOrderNumber());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());
        response.setPaymentStatus(order.getPaymentStatus());
        response.setPaymentMethod(order.getPaymentMethod());
        response.setDeliveryAddress(order.getDeliveryAddress());
        response.setPhoneNumber(order.getPhoneNumber());
        response.setCreatedAt(order.getCreatedAt());
        
        if (order.getDeliverySlot() != null) {
            DeliverySlotResponse slotResponse = new DeliverySlotResponse();
            slotResponse.setId(order.getDeliverySlot().getId());
            slotResponse.setDeliveryDate(order.getDeliverySlot().getDeliveryDate());
            slotResponse.setStartTime(order.getDeliverySlot().getStartTime());
            slotResponse.setEndTime(order.getDeliverySlot().getEndTime());
            response.setDeliverySlot(slotResponse);
        }

        if (order.getDeliveryGuy() != null) {
            DeliveryGuy guy = order.getDeliveryGuy();
            DeliveryGuyResponse guyResponse = new DeliveryGuyResponse(
                guy.getId(),
                guy.getName(),
                guy.getPhoneNumber(),
                guy.getRating(),
                guy.getProfileImageUrl()
            );
            response.setDeliveryGuy(guyResponse);
        }
        
        List<OrderItemResponse> items = order.getOrderItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getPrice(),
                        item.getSubtotal()
                ))
                .collect(Collectors.toList());
        response.setItems(items);
        
        return response;
    }
}
