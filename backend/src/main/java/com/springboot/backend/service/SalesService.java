package com.springboot.backend.service;

import com.springboot.backend.dto.*;
import com.springboot.backend.entity.*;
import com.springboot.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SalesService {
    private final SalesRepository salesRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public SalesResponse create(Long userId, SalesRequest request) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        ProductEntity product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (product.getStock() < request.getQuantity()) {
            throw new IllegalArgumentException("Insufficient stock. Available: " + product.getStock());
        }

        product.setStock(product.getStock() - request.getQuantity());
        productRepository.save(product);

        SalesEntity sale = SalesEntity.builder()
                .recordedBy(user)
                .product(product)
                .location(request.getLocation())
                .language(request.getLanguage())
                .quantity(request.getQuantity())
                .sellingPrice(request.getSellingPrice())
                .saleDate(LocalDateTime.now())
                .build();

        return map(salesRepository.save(sale));
    }

    @Transactional(readOnly = true)
    public List<SalesResponse> getAll() {
        return salesRepository.findAll().stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public SalesResponse getById(Long id) {
        return map(salesRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found: " + id)));
    }

    @Transactional(readOnly = true)
    public List<SalesResponse> getByUser(Long userId) {
        return salesRepository.findByRecordedBy_UserId(userId).stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<SalesResponse> getByProduct(Long productId) {
        return salesRepository.findByProduct_ProductId(productId).stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<SalesResponse> getByLocation(com.springboot.backend.enums.Location location) {
        return salesRepository.findByLocation(location).stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<SalesResponse> getBetween(LocalDateTime start, LocalDateTime end) {
        if (start.isAfter(end)) throw new IllegalArgumentException("Start date must be before end date");
        return salesRepository.findBySaleDateBetween(start, end).stream().map(this::map).toList();
    }

    @Transactional
    public void delete(Long id) {
        SalesEntity sale = salesRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found: " + id));
        ProductEntity product = sale.getProduct();
        product.setStock(product.getStock() + sale.getQuantity());
        productRepository.save(product);
        salesRepository.delete(sale);
    }

    private SalesResponse map(SalesEntity sale) {
        BigDecimal total = sale.getSellingPrice().multiply(BigDecimal.valueOf(sale.getQuantity()));
        return SalesResponse.builder()
                .saleId(sale.getSaleId())
                .userId(sale.getRecordedBy().getUserId())
                .username(sale.getRecordedBy().getUsername())
                .productId(sale.getProduct().getProductId())
                .productName(sale.getProduct().getProductName())
                .location(sale.getLocation())
                .language(sale.getLanguage())
                .quantity(sale.getQuantity())
                .sellingPrice(sale.getSellingPrice())
                .totalAmount(total)
                .saleDate(sale.getSaleDate())
                .build();
    }
}
