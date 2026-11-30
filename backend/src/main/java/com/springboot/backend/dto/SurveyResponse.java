package com.springboot.backend.dto;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SurveyResponse {
    private Long surveyId;
    private Long userId;
    private String recordedBy;
    private String personName;
    private String personPhoneNo;
    private Location location;
    private Language language;
}
