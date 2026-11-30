package com.springboot.backend.dto;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SurveyRequest {
    @Size(max = 120)
    private String personName;
    @Size(max = 20)
    private String personPhoneNo;
    @NotNull
    private Location location;
    @NotNull
    private Language language;
}
