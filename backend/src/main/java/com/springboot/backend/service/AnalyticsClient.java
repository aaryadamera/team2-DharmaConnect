package com.springboot.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsClient {
    private final RestClient.Builder restClientBuilder;

    @Value("${app.python.base-url}")
    private String baseUrl;
    @Value("${app.python.recommendations-path}")
    private String recommendationsPath;
    @Value("${app.python.demand-path}")
    private String demandPath;

    public Object getRecommendations() {
        return callPython(recommendationsPath);
    }

    public Object getDemandAnalytics() {
        return callPython(demandPath);
    }

    private Object callPython(String path) {
        try {
            return restClientBuilder.baseUrl(baseUrl).build()
                    .get().uri(path).retrieve().body(Object.class);
        } catch (Exception ex) {
            throw new AnalyticsServiceUnavailableException(
                    "Python analytics service is unavailable. Check PYTHON_SERVICE_URL and FastAPI.", ex);
        }
    }
}
