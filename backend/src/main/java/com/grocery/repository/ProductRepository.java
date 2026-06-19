package com.grocery.repository;

import com.grocery.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor; // Import this
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> { // Extend JpaSpecificationExecutor
    List<Product> findByCategoryId(Long categoryId);
    // The following query might be replaced or enhanced by specifications
    // List<Product> findByIsAvailableTrue(); 
    
    // This query can be simplified or handled by specifications for more flexibility
    // @Query("SELECT p FROM Product p WHERE p.isAvailable = true AND p.stockQuantity > 0")
    // List<Product> findAllAvailableProducts();
}
