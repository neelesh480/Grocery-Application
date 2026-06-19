package com.grocery.config;

import com.grocery.entity.*;
import com.grocery.repository.*;
import com.grocery.service.ReviewService; // Import ReviewService
import com.grocery.dto.ReviewRequest; // Import ReviewRequest
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Collections;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final DeliverySlotRepository deliverySlotRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final DeliveryGuyRepository deliveryGuyRepository;
    private final ReviewRepository reviewRepository; // Inject ReviewRepository
    private final ReviewService reviewService; // Inject ReviewService

    @Override
    public void run(String... args) throws Exception {
        initializeCategories();
        initializeProducts();
        initializeDeliverySlots();
        initializeAdminUser();
        initializeDeliveryGuys();
        initializeReviews(); // Call initializeReviews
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
        createProduct("Beef Meat", "Premium quality beef", new BigDecimal("10.99"), 100, "kg", meat, 4.5, 25, "High-quality beef, perfect for grilling or roasting. Sourced from local farms.");
        createProduct("Chicken Meat", "Fresh chicken", new BigDecimal("8.99"), 150, "kg", meat, 4.2, 18, "Farm-fresh chicken, versatile for any recipe. Low in fat, high in protein.");
        createProduct("Pork Meat", "Quality pork", new BigDecimal("7.99"), 80, "kg", meat, 4.0, 15, "Tender pork cuts, ideal for slow cooking or pan-frying. Rich in flavor.");
        createProduct("Lamb Meat", "Tender lamb", new BigDecimal("12.99"), 60, "kg", meat, 4.8, 32, "Finest lamb cuts, known for their delicate taste and tenderness. A gourmet choice.");
        
        // Vegetables
        createProduct("Tomato", "Fresh tomatoes", new BigDecimal("2.99"), 200, "kg", vegetables, 4.6, 22, "Juicy red tomatoes, perfect for salads, sauces, or sandwiches. Rich in vitamins.");
        createProduct("Carrot", "Organic carrots", new BigDecimal("1.99"), 180, "kg", vegetables, 4.3, 17, "Sweet and crunchy organic carrots. Great for snacking or cooking.");
        createProduct("Spinach", "Fresh spinach", new BigDecimal("3.99"), 120, "kg", vegetables, 4.7, 28, "Nutrient-rich fresh spinach, excellent for healthy meals. Boosts energy.");
        createProduct("Broccoli", "Green broccoli", new BigDecimal("2.49"), 140, "kg", vegetables, 4.4, 20, "Healthy green broccoli, packed with fiber and vitamins. Steams perfectly.");
        
        // Fruits
        createProduct("Apple", "Red apples", new BigDecimal("1.49"), 250, "kg", fruits, 4.2, 16, "Crisp red apples, a healthy snack or addition to any meal. Naturally sweet.");
        createProduct("Banana", "Yellow bananas", new BigDecimal("0.99"), 300, "kg", fruits, 4.1, 14, "Energy-boosting yellow bananas, great for on-the-go. Rich in potassium.");
        createProduct("Orange", "Fresh oranges", new BigDecimal("1.79"), 220, "kg", fruits, 4.3, 18, "Zesty fresh oranges, full of Vitamin C. Perfect for juice or a snack.");
        createProduct("Grapes", "Sweet grapes", new BigDecimal("3.99"), 180, "kg", fruits, 4.5, 24, "Delicious sweet grapes, ideal for snacking or desserts. Refreshing and juicy.");
        
        // Dairy
        createProduct("Milk", "Fresh milk", new BigDecimal("2.99"), 200, "ltr", dairy, 4.4, 19, "Pure fresh milk, essential for your daily needs. Great with cereal or coffee.");
        createProduct("Cheese", "Cheddar cheese", new BigDecimal("4.99"), 100, "kg", dairy, 4.8, 32, "Rich cheddar cheese, perfect for sandwiches or cooking. A family favorite.");
        createProduct("Yogurt", "Greek yogurt", new BigDecimal("1.99"), 150, "kg", dairy, 4.2, 15, "Creamy Greek yogurt, high in protein. Enjoy with fruits or honey.");
        createProduct("Butter", "Fresh butter", new BigDecimal("3.49"), 120, "kg", dairy, 4.6, 27, "Premium fresh butter, enhances the flavor of any dish. A kitchen staple.");
        
        // Grains
        createProduct("Rice", "White rice", new BigDecimal("4.99"), 300, "kg", grains, 4.7, 23, "Fluffy white rice, a versatile base for many meals. Easy to cook.");
        createProduct("Wheat", "Whole wheat", new BigDecimal("3.99"), 250, "kg", grains, 4.5, 21, "Nutritious whole wheat, great for baking or healthy recipes. High in fiber.");
        createProduct("Oats", "Rolled oats", new BigDecimal("2.99"), 200, "kg", grains, 4.3, 17, "Hearty rolled oats, perfect for a healthy breakfast. Provides sustained energy.");
        createProduct("Barley", "Pearl barley", new BigDecimal("3.49"), 180, "kg", grains, 4.4, 19, "Wholesome pearl barley, excellent for soups and stews. Adds a rich texture.");
    }
    
    private void createProduct(String name, String description, BigDecimal price, 
                               int stockQuantity, String unit, Category category, 
                               double averageRating, int reviewCount, String longDescription) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setLongDescription(longDescription);
        product.setPrice(price);
        product.setStockQuantity(stockQuantity);
        product.setUnit(unit);
        product.setCategory(category);
        product.setIsAvailable(true);
        product.setAverageRating(averageRating);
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

    private void initializeReviews() {
        if (reviewRepository.count() > 0) return;

        User testUser = userRepository.findByEmail("user@gmail.com")
                .orElseThrow(() -> new RuntimeException("Test user not found for reviews"));
        
        // Temporarily set authentication for the test user to allow reviewService.addReview
        UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                testUser.getEmail(),
                null,
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + testUser.getRole().name()))
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);

        List<Product> products = productRepository.findAll();
        if (products.isEmpty()) {
            System.out.println("No products found to add reviews to.");
            return;
        }

        // Add reviews for a few products
        products.stream().filter(p -> p.getName().equals("Apple")).findFirst().ifPresent(apple -> {
            addSampleReview(apple.getId(), 5, "Excellent fresh apples, very crisp and juicy!");
        });

        products.stream().filter(p -> p.getName().equals("Banana")).findFirst().ifPresent(banana -> {
            addSampleReview(banana.getId(), 4, "Good quality bananas, perfect for smoothies.");
        });

        products.stream().filter(p -> p.getName().equals("Milk")).findFirst().ifPresent(milk -> {
            addSampleReview(milk.getId(), 5, "Always fresh and delicious milk. Highly recommend.");
            addSampleReview(milk.getId(), 3, "Decent milk, but sometimes the expiry date is too close.");
        });

        products.stream().filter(p -> p.getName().equals("Tomato")).findFirst().ifPresent(tomato -> {
            addSampleReview(tomato.getId(), 4, "Fresh tomatoes, good for salads. A bit pricey though.");
        });

        // Clear authentication context
        SecurityContextHolder.clearContext();
    }

    private void addSampleReview(Long productId, Integer rating, String comment) {
        ReviewRequest request = new ReviewRequest();
        request.setProductId(productId);
        request.setRating(rating);
        request.setComment(comment);
        try {
            reviewService.addReview(request);
        } catch (Exception e) {
            System.err.println("Failed to add review for product " + productId + ": " + e.getMessage());
        }
    }
}
