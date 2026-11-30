package com.springboot.backend.service;

import com.springboot.backend.dto.*;
import com.springboot.backend.entity.*;
import com.springboot.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final ProductCategoryRepository categoryRepository;

    @Transactional
    public ProductResponse create(ProductRequest request) {
        ProductCategoryEntity category = findCategory(request.getCategoryId());
        ProductEntity product = ProductEntity.builder()
                .productName(request.getProductName().trim())
                .category(category)
                .stock(request.getStock())
                .price(request.getPrice())
                .description(request.getDescription())
                .build();
        return map(productRepository.save(product));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getAll() {
        return productRepository.findAll().stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse getById(Long id) {
        return map(findProduct(id));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getByCategory(Long categoryId) {
        findCategory(categoryId);
        return productRepository.findByCategory_CategoryId(categoryId)
                .stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> search(String name) {
        return productRepository.findByProductNameContainingIgnoreCase(name)
                .stream().map(this::map).toList();
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        ProductEntity product = findProduct(id);
        product.setProductName(request.getProductName().trim());
        product.setCategory(findCategory(request.getCategoryId()));
        product.setStock(request.getStock());
        product.setPrice(request.getPrice());
        product.setDescription(request.getDescription());
        return map(productRepository.save(product));
    }

    @Transactional
    public ProductResponse updateStock(Long id, Integer stock) {
        ProductEntity product = findProduct(id);
        product.setStock(stock);
        return map(productRepository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        productRepository.delete(findProduct(id));
    }

    private ProductEntity findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    private ProductCategoryEntity findCategory(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    private ProductResponse map(ProductEntity p) {
        return ProductResponse.builder()
                .productId(p.getProductId())
                .productName(p.getProductName())
                .categoryId(p.getCategory().getCategoryId())
                .categoryName(p.getCategory().getCategoryName())
                .stock(p.getStock())
                .price(p.getPrice())
                .description(p.getDescription())
                .build();
    }
}
