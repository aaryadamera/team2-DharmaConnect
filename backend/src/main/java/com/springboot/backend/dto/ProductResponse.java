package com.springboot.backend.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductResponse {
    private Long productId;
    private String productName;
    private Long categoryId;
    private String categoryName;
    private Integer stock;
    private BigDecimal price;
    private String description;
}
