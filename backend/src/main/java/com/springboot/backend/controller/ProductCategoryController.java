package com.springboot.backend.controller;

import com.springboot.backend.dto.*;
import com.springboot.backend.service.ProductCategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class ProductCategoryController {
    private final ProductCategoryService service;

    @GetMapping
    public List<ProductCategoryResponse> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ProductCategoryResponse getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public ProductCategoryResponse create(@Valid @RequestBody ProductCategoryRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public ProductCategoryResponse update(@PathVariable Long id,
                                          @Valid @RequestBody ProductCategoryRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
