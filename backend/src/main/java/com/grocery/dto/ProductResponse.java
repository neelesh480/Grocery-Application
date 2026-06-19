package com.grocery.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private String longDescription;
    private BigDecimal price;
    private Integer stockQuantity;
    private String unit;
    private String imageUrl;
    private String categoryName;
    private Long categoryId;
    private Boolean isAvailable;
    private Double discountPercentage;
    private Double averageRating; // Renamed for clarity and consistency with entity
    private Integer reviewCount;
    private List<ReviewResponse> productReviews;
}
