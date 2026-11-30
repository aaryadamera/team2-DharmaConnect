package com.springboot.backend.repository;

import com.springboot.backend.entity.ProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<ProductEntity, Long> {
    List<ProductEntity> findByCategory_CategoryId(Long categoryId);
    List<ProductEntity> findByProductNameContainingIgnoreCase(String productName);
}
