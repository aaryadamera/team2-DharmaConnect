# Architecture

```text
React frontend -> Java Spring Boot -> PostgreSQL
                         |
                         v
                   Python FastAPI
```

- React communicates with Java.
- Java owns authentication, business logic, and PostgreSQL access.
- Java calls Python for analytics and recommendations.
- Python returns JSON results to Java.
- Python does not directly access the business database.
