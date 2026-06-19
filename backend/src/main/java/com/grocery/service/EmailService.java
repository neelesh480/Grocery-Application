package com.grocery.service;

import com.grocery.entity.Order;
import com.grocery.entity.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${inventory.low-stock-alert-email}")
    private String lowStockAlertEmail;

    public void sendOrderConfirmationEmail(Order order) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            String recipientEmail = order.getUser() != null ? order.getUser().getEmail() : order.getGuestEmail();
            String recipientName = order.getUser() != null ? order.getUser().getName() : order.getGuestName();

            if (recipientEmail == null) {
                System.err.println("Cannot send order confirmation email: Recipient email is null for order " + order.getId());
                return;
            }

            message.setTo(recipientEmail);
            message.setSubject("Order Confirmation - Grocery Store #" + order.getOrderNumber());
            message.setText(buildOrderConfirmationEmailContent(order, recipientName));
            mailSender.send(message);
            System.out.println("Order confirmation email sent successfully to " + recipientEmail + " for order " + order.getOrderNumber());
        } catch (MailException e) {
            System.err.println("Error sending order confirmation email for order " + order.getOrderNumber() + ": " + e.getMessage());
        }
    }

    public void sendPaymentConfirmationEmail(Order order) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            String recipientEmail = order.getUser() != null ? order.getUser().getEmail() : order.getGuestEmail();
            String recipientName = order.getUser() != null ? order.getUser().getName() : order.getGuestName();

            if (recipientEmail == null) {
                System.err.println("Cannot send payment confirmation email: Recipient email is null for order " + order.getId());
                return;
            }

            message.setTo(recipientEmail);
            message.setSubject("Payment Confirmed - Grocery Store #" + order.getOrderNumber());
            message.setText(buildPaymentConfirmationEmailContent(order, recipientName));
            mailSender.send(message);
            System.out.println("Payment confirmation email sent successfully to " + recipientEmail + " for order " + order.getOrderNumber());
        } catch (MailException e) {
            System.err.println("Error sending payment confirmation email for order " + order.getOrderNumber() + ": " + e.getMessage());
        }
    }

    public void sendLowStockAlert(Product product, int currentStock, int threshold) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(lowStockAlertEmail);
            message.setSubject("LOW STOCK ALERT: " + product.getName());
            message.setText(String.format(
                    "Product: %s (ID: %d)\n" +
                    "Current Stock: %d %s\n" +
                    "Low Stock Threshold: %d %s\n" +
                    "Action Required: Please reorder this product soon!",
                    product.getName(), product.getId(), currentStock, product.getUnit(), threshold, product.getUnit()
            ));
            mailSender.send(message);
            System.out.println("Low stock alert sent for product: " + product.getName());
        } catch (MailException e) {
            System.err.println("Error sending low stock alert for product " + product.getName() + ": " + e.getMessage());
        }
    }

    private String buildOrderConfirmationEmailContent(Order order, String recipientName) {
        StringBuilder content = new StringBuilder();
        content.append("Dear ").append(recipientName).append(",\n\n");
        content.append("Thank you for your order from Grocery Store!\n");
        content.append("Your order #").append(order.getOrderNumber()).append(" has been placed successfully.\n\n");
        content.append("Order Details:\n");
        order.getOrderItems().forEach(item ->
                content.append("- ").append(item.getProduct().getName())
                        .append(" x ").append(item.getQuantity())
                        .append(" (").append(item.getPrice()).append(" each)\n")
        );
        content.append("\nTotal Amount: ").append(order.getTotalAmount()).append("\n");
        content.append("Delivery Address: ").append(order.getDeliveryAddress()).append("\n");
        content.append("Delivery Slot: ").append(order.getDeliverySlot().getDeliveryDate())
                .append(" ").append(order.getDeliverySlot().getStartTime())
                .append("-").append(order.getDeliverySlot().getEndTime()).append("\n");
        content.append("\nWe will notify you once your order is confirmed and shipped.\n");
        content.append("Thank you for shopping with us!\n");
        content.append("Grocery Store Team");
        return content.toString();
    }

    private String buildPaymentConfirmationEmailContent(Order order, String recipientName) {
        StringBuilder content = new StringBuilder();
        content.append("Dear ").append(recipientName).append(",\n\n");
        content.append("Your payment for order #").append(order.getOrderNumber()).append(" has been successfully confirmed!\n\n");
        content.append("Transaction ID: ").append(order.getPaymentTransactionId()).append("\n");
        content.append("Total Amount Paid: ").append(order.getTotalAmount()).append("\n");
        content.append("Current Status: ").append(order.getStatus()).append("\n");
        content.append("\nYour order is now being processed and will be prepared for delivery.\n");
        content.append("Thank you for shopping with us!\n");
        content.append("Grocery Store Team");
        return content.toString();
    }
}
