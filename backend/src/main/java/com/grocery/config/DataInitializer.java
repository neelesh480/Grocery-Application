package com.grocery.config;

import com.grocery.entity.*;
import com.grocery.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final DeliverySlotRepository deliverySlotRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final DeliveryGuyRepository deliveryGuyRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeCategories();
        initializeProducts();
        initializeDeliverySlots();
        initializeAdminUser();
        initializeDeliveryGuys();
    }
    
    private void initializeCategories() {
        if (categoryRepository.count() > 0) return;
        
        Category meat = new Category();
        meat.setName("Meat");
        meat.setDescription("Fresh meat products");
        meat.setImageUrl("/assets/meat.png");
        categoryRepository.save(meat);
        
        Category vegetables = new Category();
        vegetables.setName("Vegetables");
        vegetables.setDescription("Fresh vegetables");
        vegetables.setImageUrl("/assets/vegetables.png");
        categoryRepository.save(vegetables);
        
        Category fruits = new Category();
        fruits.setName("Fruits");
        fruits.setDescription("Fresh fruits");
        fruits.setImageUrl("/assets/fruits.png");
        categoryRepository.save(fruits);
        
        Category dairy = new Category();
        dairy.setName("Dairy");
        dairy.setDescription("Fresh dairy products");
        dairy.setImageUrl("/assets/dairy.png");
        categoryRepository.save(dairy);
        
        Category grains = new Category();
        grains.setName("Grains");
        grains.setDescription("Grains and cereals");
        grains.setImageUrl("/assets/grains.png");
        categoryRepository.save(grains);
    }
    
    private void initializeProducts() {
        if (productRepository.count() > 0) return;
        
        Category meat = categoryRepository.findByName("Meat").orElseThrow();
        Category vegetables = categoryRepository.findByName("Vegetables").orElseThrow();
        Category fruits = categoryRepository.findByName("Fruits").orElseThrow();
        Category dairy = categoryRepository.findByName("Dairy").orElseThrow();
        Category grains = categoryRepository.findByName("Grains").orElseThrow();
        
        // Meat products
        createProduct("Beef Meat", "Premium quality beef", new BigDecimal("10.99"), 100, "kg", meat, 4.5, 25);
        createProduct("Chicken Meat", "Fresh chicken", new BigDecimal("8.99"), 150, "kg", meat, 4.2, 18);
        createProduct("Pork Meat", "Quality pork", new BigDecimal("7.99"), 80, "kg", meat, 4.0, 15);
        createProduct("Lamb Meat", "Tender lamb", new BigDecimal("12.99"), 60, "kg", meat, 4.8, 32);
        
        // Vegetables
        createProduct("Tomato", "Fresh tomatoes", new BigDecimal("2.99"), 200, "kg", vegetables, 4.6, 22);
        createProduct("Carrot", "Organic carrots", new BigDecimal("1.99"), 180, "kg", vegetables, 4.3, 17);
        createProduct("Spinach", "Fresh spinach", new BigDecimal("3.99"), 120, "kg", vegetables, 4.7, 28);
        createProduct("Broccoli", "Green broccoli", new BigDecimal("2.49"), 140, "kg", vegetables, 4.4, 20);
        
        // Fruits
        createProduct("Apple", "Red apples", new BigDecimal("1.49"), 250, "kg", fruits, 4.2, 16);
        createProduct("Banana", "Yellow bananas", new BigDecimal("0.99"), 300, "kg", fruits, 4.1, 14);
        createProduct("Orange", "Fresh oranges", new BigDecimal("1.79"), 220, "kg", fruits, 4.3, 18);
        createProduct("Grapes", "Sweet grapes", new BigDecimal("3.99"), 180, "kg", fruits, 4.5, 24);
        
        // Dairy
        createProduct("Milk", "Fresh milk", new BigDecimal("2.99"), 200, "ltr", dairy, 4.4, 19);
        createProduct("Cheese", "Cheddar cheese", new BigDecimal("4.99"), 100, "kg", dairy, 4.8, 32);
        createProduct("Yogurt", "Greek yogurt", new BigDecimal("1.99"), 150, "kg", dairy, 4.2, 15);
        createProduct("Butter", "Fresh butter", new BigDecimal("3.49"), 120, "kg", dairy, 4.6, 27);
        
        // Grains
        createProduct("Rice", "White rice", new BigDecimal("4.99"), 300, "kg", grains, 4.7, 23);
        createProduct("Wheat", "Whole wheat", new BigDecimal("3.99"), 250, "kg", grains, 4.5, 21);
        createProduct("Oats", "Rolled oats", new BigDecimal("2.99"), 200, "kg", grains, 4.3, 17);
        createProduct("Barley", "Pearl barley", new BigDecimal("3.49"), 180, "kg", grains, 4.4, 19);
    }
    
    private void createProduct(String name, String description, BigDecimal price, 
                               int stockQuantity, String unit, Category category, 
                               double reviews, int reviewCount) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(price);
        product.setStockQuantity(stockQuantity);
        product.setUnit(unit);
        product.setCategory(category);
        product.setIsAvailable(true);
        product.setReviews(reviews);
        product.setReviewCount(reviewCount);
        product.setImageUrl("https://via.placeholder.com/300x200?text=" + name.replace(" ", "+"));
        productRepository.save(product);
    }
    
    private void initializeDeliverySlots() {
        if (deliverySlotRepository.count() > 0) return;
        
        LocalDate today = LocalDate.now();
        
        for (int day = 0; day < 7; day++) {
            LocalDate deliveryDate = today.plusDays(day);
            
            // Morning slot: 8:00 AM - 12:00 PM
            createDeliverySlot(deliveryDate, LocalTime.of(8, 0), LocalTime.of(12, 0));
            
            // Afternoon slot: 12:00 PM - 4:00 PM
            createDeliverySlot(deliveryDate, LocalTime.of(12, 0), LocalTime.of(16, 0));
            
            // Evening slot: 4:00 PM - 10:00 PM
            createDeliverySlot(deliveryDate, LocalTime.of(16, 0), LocalTime.of(22, 0));
        }
    }
    
    private void createDeliverySlot(LocalDate date, LocalTime startTime, LocalTime endTime) {
        DeliverySlot slot = new DeliverySlot();
        slot.setDeliveryDate(date);
        slot.setStartTime(startTime);
        slot.setEndTime(endTime);
        slot.setMaxOrders(50);
        slot.setCurrentOrders(0);
        slot.setIsAvailable(true);
        deliverySlotRepository.save(slot);
    }
    
    private void initializeAdminUser() {
        if (userRepository.count() > 0) return;
        
        User admin = new User();
        admin.setName("Admin User");
        admin.setEmail("admin@grocery.com");
        admin.setPassword(passwordEncoder.encode("Admin@123"));
        admin.setPhoneNumber("1234567890");
        admin.setAddress("Admin Address");
        admin.setRole(User.Role.ADMIN);
        admin.setIsActive(true);
        userRepository.save(admin);
        
        User testUser = new User();
        testUser.setName("Test User");
        testUser.setEmail("user@gmail.com");
        testUser.setPassword(passwordEncoder.encode("User1234"));
        testUser.setPhoneNumber("9876543210");
        testUser.setAddress("123 Main Street");
        testUser.setRole(User.Role.USER);
        testUser.setIsActive(true);
        userRepository.save(testUser);
    }

    private void initializeDeliveryGuys() {
        if (deliveryGuyRepository.count() > 0) return;

        createDeliveryGuy("John Doe", "111-222-3333", 4.8, "https://i.pravatar.cc/150?img=1");
        createDeliveryGuy("Jane Smith", "444-555-6666", 4.9, "https://i.pravatar.cc/150?img=2");
        createDeliveryGuy("Mike Johnson", "777-888-9999", 4.7, "https://i.pravatar.cc/150?img=3");
    }

    private void createDeliveryGuy(String name, String phone, double rating, String imageUrl) {
        DeliveryGuy guy = new DeliveryGuy();
        guy.setName(name);
        guy.setPhoneNumber(phone);
        guy.setRating(rating);
        guy.setProfileImageUrl(imageUrl);
        deliveryGuyRepository.save(guy);
    }
}
