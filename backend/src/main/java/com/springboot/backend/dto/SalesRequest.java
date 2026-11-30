package com.springboot.backend.dto;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesRequest {
    @NotNull @Positive
    private Long productId;
    @NotNull @Min(1)
    private Integer quantity;
    @NotNull @DecimalMin("0.00")
    private BigDecimal sellingPrice;
    @NotNull
    private Location location;
    @NotNull
    private Language language;
}
