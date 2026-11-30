package com.springboot.backend.service;

import com.springboot.backend.dto.*;
import com.springboot.backend.entity.ProductCategoryEntity;
import com.springboot.backend.repository.ProductCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductCategoryService {
    private final ProductCategoryRepository repository;

    @Transactional
    public ProductCategoryResponse create(ProductCategoryRequest request) {
        if (repository.existsByCategoryNameIgnoreCase(request.getCategoryName().trim())) {
            throw new IllegalArgumentException("Category name already exists");
        }
        ProductCategoryEntity entity = ProductCategoryEntity.builder()
                .categoryName(request.getCategoryName().trim())
                .description(request.getDescription())
                .build();
        return map(repository.save(entity));
    }

    @Transactional(readOnly = true)
    public List<ProductCategoryResponse> getAll() {
        return repository.findAll().stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public ProductCategoryResponse getById(Long id) {
        return map(findCategory(id));
    }

    @Transactional
    public ProductCategoryResponse update(Long id, ProductCategoryRequest request) {
        ProductCategoryEntity entity = findCategory(id);
        String newName = request.getCategoryName().trim();
        if (!entity.getCategoryName().equalsIgnoreCase(newName)
                && repository.existsByCategoryNameIgnoreCase(newName)) {
            throw new IllegalArgumentException("Category name already exists");
        }
        entity.setCategoryName(newName);
        entity.setDescription(request.getDescription());
        return map(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findCategory(id));
    }

    private ProductCategoryEntity findCategory(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    private ProductCategoryResponse map(ProductCategoryEntity entity) {
        return ProductCategoryResponse.builder()
                .categoryId(entity.getCategoryId())
                .categoryName(entity.getCategoryName())
                .description(entity.getDescription())
                .build();
    }
}
