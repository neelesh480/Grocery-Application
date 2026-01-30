package com.grocery.repository;

import com.grocery.entity.DeliveryGuy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeliveryGuyRepository extends JpaRepository<DeliveryGuy, Long> {

    @Query(value = "SELECT * FROM delivery_guys ORDER BY RAND() LIMIT 1", nativeQuery = true)
    DeliveryGuy findRandomDeliveryGuy();
}
