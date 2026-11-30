package com.springboot.backend.controller;

import com.springboot.backend.dto.*;
import com.springboot.backend.enums.*;
import com.springboot.backend.security.UserPrincipal;
import com.springboot.backend.service.SurveyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/surveys")
@RequiredArgsConstructor
public class SurveyController {
    private final SurveyService service;

    @PostMapping
    public SurveyResponse create(@AuthenticationPrincipal UserPrincipal principal,
                                 @Valid @RequestBody SurveyRequest request) {
        return service.create(principal.getUserId(), request);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SurveyResponse> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public SurveyResponse getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/my")
    public List<SurveyResponse> getMine(@AuthenticationPrincipal UserPrincipal principal) {
        return service.getByUser(principal.getUserId());
    }

    @GetMapping("/location/{location}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SurveyResponse> getByLocation(@PathVariable Location location) {
        return service.getByLocation(location);
    }

    @GetMapping("/language/{language}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public List<SurveyResponse> getByLanguage(@PathVariable Language language) {
        return service.getByLanguage(language);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','OWNER')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
