package com.springboot.backend.entity;

import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "surveys")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SurveyEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long surveyId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity recordedBy;

    @Column(length = 120)
    private String personName;

    @Column(length = 20)
    private String personPhoneNo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Location location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Language language;
}
