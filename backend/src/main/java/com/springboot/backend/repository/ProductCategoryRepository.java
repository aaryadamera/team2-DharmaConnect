package com.springboot.backend.repository;

import com.springboot.backend.entity.ProductCategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductCategoryRepository extends JpaRepository<ProductCategoryEntity, Long> {
    boolean existsByCategoryNameIgnoreCase(String categoryName);
}
