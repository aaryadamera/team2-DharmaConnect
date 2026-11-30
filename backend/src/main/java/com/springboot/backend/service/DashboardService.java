package com.springboot.backend.service;

import com.springboot.backend.dto.DashboardSummaryResponse;
import com.springboot.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class DashboardService {
    private final ProductRepository productRepository;
    private final ProductCategoryRepository categoryRepository;
    private final SalesRepository salesRepository;
    private final SurveyRepository surveyRepository;

    @Transactional(readOnly = true)
    public DashboardSummaryResponse getSummary() {
        var sales = salesRepository.findAll();
        long units = sales.stream().mapToLong(s -> s.getQuantity()).sum();
        BigDecimal revenue = sales.stream()
                .map(s -> s.getSellingPrice().multiply(BigDecimal.valueOf(s.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return DashboardSummaryResponse.builder()
                .totalProducts(productRepository.count())
                .totalCategories(categoryRepository.count())
                .totalSalesTransactions(sales.size())
                .totalUnitsSold(units)
                .totalSalesRevenue(revenue)
                .totalSurveyResponses(surveyRepository.count())
                .build();
    }
}
