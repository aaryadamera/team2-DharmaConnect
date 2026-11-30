package com.springboot.backend.dto;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesResponse {
    private Long saleId;
    private Long userId;
    private String username;
    private Long productId;
    private String productName;
    private Location location;
    private Language language;
    private Integer quantity;
    private BigDecimal sellingPrice;
    private BigDecimal totalAmount;
    private LocalDateTime saleDate;
}
