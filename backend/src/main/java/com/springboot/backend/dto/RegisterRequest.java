package com.springboot.backend.dto;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RegisterRequest {
    @NotBlank @Size(max = 80)
    private String username;
    @NotBlank @Email @Size(max = 150)
    private String email;
    @NotBlank @Size(min = 8, max = 100)
    private String password;
    @Size(max = 20)
    private String phone;
    @Min(13) @Max(120)
    private Integer age;
    private Location location;
    private Language language;
}
