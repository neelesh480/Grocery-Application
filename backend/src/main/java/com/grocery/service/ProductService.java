package com.grocery.service;

import com.grocery.dto.ProductResponse;
import com.grocery.dto.ReviewResponse;
import com.grocery.entity.Product;
import com.grocery.entity.Review;
import com.grocery.repository.CategoryRepository;
import com.grocery.repository.ProductRepository;
import com.grocery.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
// Removed Cache imports
// import org.springframework.cache.annotation.CacheEvict;
// import org.springframework.cache.annotation.Cacheable;
// import org.springframework.cache.annotation.Caching;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import static com.grocery.service.ProductSpecification.*; // Import static methods

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {
    
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ReviewRepository reviewRepository;
    private final EmailService emailService; // Inject EmailService

    @Value("${inventory.low-stock-threshold}")
    private int lowStockThreshold;
    
    // @Cacheable(value = "products", key = "{#categoryId, #searchTerm, #minPrice, #maxPrice, #onSale, #inStock, #minRating, #sortBy, #sortDir}") // Removed
    public List<ProductResponse> getFilteredProducts(
            Long categoryId,
            String searchTerm,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Boolean onSale,
            Boolean inStock,
            Double minRating,
            String sortBy,
            String sortDir) {

        Specification<Product> spec = Specification
                .where(isAvailable())
                .and(hasStock())
                .and(withCategory(categoryId))
                .and(withSearch(searchTerm))
                .and(withMinPrice(minPrice))
                .and(withMaxPrice(maxPrice))
                .and(withOnSale(onSale))
                .and(withInStock(inStock))
                .and(withMinRating(minRating));

        Sort sort = Sort.unsorted();
        if (StringUtils.hasText(sortBy)) {
            Sort.Direction direction = "desc".equalsIgnoreCase(sortDir) ? Sort.Direction.DESC : Sort.Direction.ASC;
            sort = Sort.by(direction, sortBy);
        } else {
            // Default sort if none specified
            sort = Sort.by(Sort.Direction.ASC, "name");
        }

        return productRepository.findAll(spec, sort).stream()
                .map(this::mapToProductResponse)
                .collect(Collectors.toList());
    }

    // @Cacheable(value = "product", key = "#id") // Removed
    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return mapToProductResponse(product);
    }

    // @Caching(evict = { // Removed
    //     @CacheEvict(value = "product", key = "#productId"),
    //     @CacheEvict(value = "products", allEntries = true)
    // })
    @Transactional
    public ProductResponse updateProductStock(Long productId, Integer newStockQuantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

        if (newStockQuantity < 0) {
            throw new IllegalArgumentException("Stock quantity cannot be negative.");
        }

        product.setStockQuantity(newStockQuantity);
        // Optionally, set isAvailable to false if stock is 0
        if (newStockQuantity == 0) {
            product.setIsAvailable(false);
        } else {
            product.setIsAvailable(true);
        }

        Product updatedProduct = productRepository.save(product);

        // Check for low stock and send alert
        if (updatedProduct.getStockQuantity() <= lowStockThreshold) {
            emailService.sendLowStockAlert(updatedProduct, updatedProduct.getStockQuantity(), lowStockThreshold);
        }

        return mapToProductResponse(updatedProduct);
    }
    
    // Helper method to map Review entity to ReviewResponse DTO
    private ReviewResponse mapToReviewToReviewResponse(Review review) {
        return new ReviewResponse(
                review.getId(),
                review.getProduct().getId(),
                review.getUser().getId(),
                review.getUser().getName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt()
        );
    }

    private ProductResponse mapToProductResponse(Product product) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setDescription(product.getDescription());
        response.setLongDescription(product.getLongDescription());
        response.setPrice(product.getPrice());
        response.setStockQuantity(product.getStockQuantity());
        response.setUnit(product.getUnit());
        response.setImageUrl(product.getImageUrl());
        response.setCategoryName(product.getCategory().getName());
        response.setCategoryId(product.getCategory().getId());
        response.setIsAvailable(product.getIsAvailable());
        response.setDiscountPercentage(product.getDiscountPercentage());
        response.setAverageRating(product.getAverageRating());
        response.setReviewCount(product.getReviewCount());

        // Fetch and map reviews for the product
        List<ReviewResponse> reviews = reviewRepository.findByProductId(product.getId()).stream()
                .map(this::mapToReviewToReviewResponse)
                .collect(Collectors.toList());
        response.setProductReviews(reviews);

        return response;
    }
}
