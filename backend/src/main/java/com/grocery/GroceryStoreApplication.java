package com.grocery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.cache.annotation.EnableCaching; // Removed Import

@SpringBootApplication
// @EnableCaching // Removed EnableCaching annotation
public class GroceryStoreApplication {
    public static void main(String[] args) {
        SpringApplication.run(GroceryStoreApplication.class, args);
    }
}
