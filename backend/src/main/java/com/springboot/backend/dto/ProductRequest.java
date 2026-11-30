package com.springboot.backend.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductRequest {
    @NotBlank @Size(max = 150)
    private String productName;
    @NotNull @Positive
    private Long categoryId;
    @NotNull @Min(0)
    private Integer stock;
    @NotNull @DecimalMin("0.00")
    private BigDecimal price;
    private String description;
}
