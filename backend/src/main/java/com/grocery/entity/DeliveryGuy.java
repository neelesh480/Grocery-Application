package com.grocery.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "delivery_guys")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DeliveryGuy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "phone_number", nullable = false)
    private String phoneNumber;

    private Double rating = 4.5;

    @Column(name = "profile_image_url")
    private String profileImageUrl;
}
