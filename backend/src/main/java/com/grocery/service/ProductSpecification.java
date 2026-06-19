package com.grocery.service;

import com.grocery.entity.Product;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;

public class ProductSpecification {

    public static Specification<Product> withCategory(Long categoryId) {
        return (root, query, criteriaBuilder) ->
                categoryId == null ? null : criteriaBuilder.equal(root.get("category").get("id"), categoryId);
    }

    public static Specification<Product> withSearch(String searchTerm) {
        return (root, query, criteriaBuilder) ->
                !StringUtils.hasText(searchTerm) ? null : criteriaBuilder.or(
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), "%" + searchTerm.toLowerCase() + "%"),
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("description")), "%" + searchTerm.toLowerCase() + "%"),
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("longDescription")), "%" + searchTerm.toLowerCase() + "%")
                );
    }

    public static Specification<Product> withMinPrice(BigDecimal minPrice) {
        return (root, query, criteriaBuilder) ->
                minPrice == null ? null : criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    public static Specification<Product> withMaxPrice(BigDecimal maxPrice) {
        return (root, query, criteriaBuilder) ->
                maxPrice == null ? null : criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice);
    }

    public static Specification<Product> withOnSale(Boolean onSale) {
        return (root, query, criteriaBuilder) ->
                onSale == null || !onSale ? null : criteriaBuilder.greaterThan(root.get("discountPercentage"), 0.0);
    }

    public static Specification<Product> withInStock(Boolean inStock) {
        return (root, query, criteriaBuilder) ->
                inStock == null || !inStock ? null : criteriaBuilder.greaterThan(root.get("stockQuantity"), 0);
    }

    public static Specification<Product> withMinRating(Double minRating) {
        return (root, query, criteriaBuilder) ->
                minRating == null ? null : criteriaBuilder.greaterThanOrEqualTo(root.get("averageRating"), minRating);
    }

    public static Specification<Product> isAvailable() {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("isAvailable"), true);
    }

    public static Specification<Product> hasStock() {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.greaterThan(root.get("stockQuantity"), 0);
    }
}
