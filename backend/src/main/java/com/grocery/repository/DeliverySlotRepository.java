package com.grocery.repository;

import com.grocery.entity.DeliverySlot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DeliverySlotRepository extends JpaRepository<DeliverySlot, Long> {
    
    @Query("SELECT d FROM DeliverySlot d WHERE d.deliveryDate >= :date AND d.isAvailable = true AND d.currentOrders < d.maxOrders ORDER BY d.deliveryDate, d.startTime")
    List<DeliverySlot> findAvailableSlots(LocalDate date);
}

