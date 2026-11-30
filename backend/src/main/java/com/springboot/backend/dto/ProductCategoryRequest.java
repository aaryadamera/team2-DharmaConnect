package com.springboot.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductCategoryRequest {
    @NotBlank @Size(max = 100)
    private String categoryName;
    private String description;
}
