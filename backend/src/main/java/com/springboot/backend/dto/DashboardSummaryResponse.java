package com.springboot.backend.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardSummaryResponse {
    private long totalProducts;
    private long totalCategories;
    private long totalSalesTransactions;
    private long totalUnitsSold;
    private BigDecimal totalSalesRevenue;
    private long totalSurveyResponses;
}
