package com.springboot.backend.repository;

import com.springboot.backend.entity.SalesEntity;
import com.springboot.backend.enums.Location;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface SalesRepository extends JpaRepository<SalesEntity, Long> {
    List<SalesEntity> findByRecordedBy_UserId(Long userId);
    List<SalesEntity> findByProduct_ProductId(Long productId);
    List<SalesEntity> findByLocation(Location location);
    List<SalesEntity> findBySaleDateBetween(LocalDateTime startDate, LocalDateTime endDate);
}
