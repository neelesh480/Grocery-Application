package com.grocery.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeliveryGuyResponse {
    private Long id;
    private String name;
    private String phoneNumber;
    private Double rating;
    private String profileImageUrl;
}
