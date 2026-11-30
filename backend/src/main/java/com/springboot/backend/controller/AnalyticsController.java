package com.springboot.backend.controller;

import com.springboot.backend.service.AnalyticsClient;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN','OWNER')")
public class AnalyticsController {
    private final AnalyticsClient analyticsClient;

    @GetMapping("/recommendations")
    public Object recommendations() {
        return analyticsClient.getRecommendations();
    }

    @GetMapping("/demand")
    public Object demand() {
        return analyticsClient.getDemandAnalytics();
    }
}
