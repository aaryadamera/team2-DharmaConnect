package com.springboot.backend.service;

import com.springboot.backend.dto.*;
import com.springboot.backend.entity.*;
import com.springboot.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SurveyService {
    private final SurveyRepository surveyRepository;
    private final UserRepository userRepository;

    @Transactional
    public SurveyResponse create(Long userId, SurveyRequest request) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        SurveyEntity survey = SurveyEntity.builder()
                .recordedBy(user)
                .personName(request.getPersonName())
                .personPhoneNo(request.getPersonPhoneNo())
                .location(request.getLocation())
                .language(request.getLanguage())
                .build();
        return map(surveyRepository.save(survey));
    }

    @Transactional(readOnly = true)
    public List<SurveyResponse> getAll() {
        return surveyRepository.findAll().stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public SurveyResponse getById(Long id) {
        return map(surveyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Survey not found: " + id)));
    }

    @Transactional(readOnly = true)
    public List<SurveyResponse> getByUser(Long userId) {
        return surveyRepository.findByRecordedBy_UserId(userId).stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<SurveyResponse> getByLocation(com.springboot.backend.enums.Location location) {
        return surveyRepository.findByLocation(location).stream().map(this::map).toList();
    }

    @Transactional(readOnly = true)
    public List<SurveyResponse> getByLanguage(com.springboot.backend.enums.Language language) {
        return surveyRepository.findByLanguage(language).stream().map(this::map).toList();
    }

    @Transactional
    public void delete(Long id) {
        surveyRepository.delete(surveyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Survey not found: " + id)));
    }

    private SurveyResponse map(SurveyEntity s) {
        return SurveyResponse.builder()
                .surveyId(s.getSurveyId())
                .userId(s.getRecordedBy().getUserId())
                .recordedBy(s.getRecordedBy().getUsername())
                .personName(s.getPersonName())
                .personPhoneNo(s.getPersonPhoneNo())
                .location(s.getLocation())
                .language(s.getLanguage())
                .build();
    }
}
