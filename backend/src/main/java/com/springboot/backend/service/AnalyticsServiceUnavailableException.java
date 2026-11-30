package com.springboot.backend.service;

public class AnalyticsServiceUnavailableException extends RuntimeException {
    public AnalyticsServiceUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }
}
