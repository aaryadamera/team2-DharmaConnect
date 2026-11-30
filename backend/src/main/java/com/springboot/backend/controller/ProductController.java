package com.springboot.backend.controller;

import com.springboot.backend.dto.*;
import com.springboot.backend.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService service;

    @GetMapping
    public List<ProductResponse> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ProductResponse getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/category/{categoryId}")
    public List<ProductResponse> getByCategory(@PathVariable Long categoryId) {
        return service.getByCategory(categoryId);
    }

    @GetMapping("/search")
    public List<ProductResponse> search(@RequestParam String name) { return service.search(name); }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public ProductResponse create(@Valid @RequestBody ProductRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public ProductResponse update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return service.update(id, request);
    }

    @PatchMapping("/{id}/stock")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public ProductResponse updateStock(@PathVariable Long id,
                                       @Valid @RequestBody StockUpdateRequest request) {
        return service.updateStock(id, request.getStock());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
