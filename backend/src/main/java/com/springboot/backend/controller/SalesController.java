package com.springboot.backend.controller;

import com.springboot.backend.dto.*;
import com.springboot.backend.enums.Location;
import com.springboot.backend.security.UserPrincipal;
import com.springboot.backend.service.SalesService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/sales")
@RequiredArgsConstructor
public class SalesController {
    private final SalesService service;

    @PostMapping
    public SalesResponse create(@AuthenticationPrincipal UserPrincipal principal,
                                @Valid @RequestBody SalesRequest request) {
        return service.create(principal.getUserId(), request);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SalesResponse> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public SalesResponse getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/my")
    public List<SalesResponse> getMySales(@AuthenticationPrincipal UserPrincipal principal) {
        return service.getByUser(principal.getUserId());
    }

    @GetMapping("/product/{productId}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SalesResponse> getByProduct(@PathVariable Long productId) {
        return service.getByProduct(productId);
    }

    @GetMapping("/location/{location}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SalesResponse> getByLocation(@PathVariable Location location) {
        return service.getByLocation(location);
    }

    @GetMapping("/date-range")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SalesResponse> getBetween(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return service.getBetween(start, end);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
