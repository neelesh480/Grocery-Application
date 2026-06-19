package com.grocery.controller;

import com.grocery.dto.ProductResponse;
import com.grocery.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ProductManagementController {

    private final ProductService productService;

    @PutMapping("/{productId}/stock")
    @PreAuthorize("hasRole('ADMIN')") // Only ADMINs can update stock
    public ResponseEntity<ProductResponse> updateProductStock(
            @PathVariable Long productId,
            @RequestParam Integer newStockQuantity) {
        return ResponseEntity.ok(productService.updateProductStock(productId, newStockQuantity));
    }
}
