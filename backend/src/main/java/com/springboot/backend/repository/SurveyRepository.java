package com.springboot.backend.repository;

import com.springboot.backend.entity.SurveyEntity;
import com.springboot.backend.enums.Language;
import com.springboot.backend.enums.Location;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SurveyRepository extends JpaRepository<SurveyEntity, Long> {
    List<SurveyEntity> findByRecordedBy_UserId(Long userId);
    List<SurveyEntity> findByLocation(Location location);
    List<SurveyEntity> findByLanguage(Language language);
}
