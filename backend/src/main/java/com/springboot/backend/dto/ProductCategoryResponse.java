package com.springboot.backend.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductCategoryResponse {
    private Long categoryId;
    private String categoryName;
    private String description;
}
