# DharmaConnect — Java Backend

Spring Boot REST API for DharmaConnect. Java owns authentication, business logic and PostgreSQL data. Python/FastAPI is called by Java for analytics only.

## Requirements
- JDK 21 or newer (JDK 22 is fine)
- PostgreSQL 14+
- Maven (or add the Maven Wrapper from your local Spring Initializr project)
- Python analytics service is optional until analytics endpoints are used

## 1. Create the database
In PostgreSQL, create a database named `dharmaconnect`:

```sql
CREATE DATABASE dharmaconnect;
```

## 2. Configure environment variables (PowerShell)

```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/dharmaconnect"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="YOUR_POSTGRES_PASSWORD"
$env:APP_PORT="8080"
```

For JWT, create a strong Base64 secret (at least 32 bytes before Base64 encoding) and set it:

```powershell
$bytes = New-Object byte[] 48
[System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
```

Optional Python service URL:

```powershell
$env:PYTHON_SERVICE_URL="http://localhost:8000"
```

## 3. Run the backend

From this folder:

```powershell
mvn spring-boot:run
```

Or, if you add the Maven Wrapper files from your Spring Initializr project:

```powershell
.\mvnw.cmd spring-boot:run
```

The API runs at `http://localhost:8080`.

The default Hibernate setting is `ddl-auto=update` for local development. For a deployed system, use database migrations (Flyway/Liquibase) and set schema management deliberately.

## 4. Authentication flow

1. Register using `POST /api/auth/register`.
2. Login using `POST /api/auth/login`.
3. Copy the returned JWT.
4. Send it on protected requests as `Authorization: Bearer <token>`.

Public registration always creates a `USER`. Do not expose an endpoint that lets users choose their own ADMIN role. Create the first ADMIN through a controlled database seed/migration or a secure administrative process.

## 5. Main endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/categories` | Authenticated |
| POST/PUT/DELETE | `/api/categories` | ADMIN / OWNER |
| GET | `/api/products` | Authenticated |
| GET | `/api/products/{id}` | Authenticated |
| GET | `/api/products/category/{categoryId}` | Authenticated |
| GET | `/api/products/search?name=rice` | Authenticated |
| POST/PUT/DELETE | `/api/products` | ADMIN / OWNER |
| PATCH | `/api/products/{id}/stock` | ADMIN / OWNER |
| POST | `/api/sales` | Authenticated |
| GET | `/api/sales/my` | Own sales |
| GET | `/api/sales` | ADMIN / OWNER |
| GET | `/api/sales/date-range?start=2026-11-01T00:00:00&end=2026-11-30T23:59:59` | ADMIN / OWNER |
| POST | `/api/surveys` | Authenticated |
| GET | `/api/surveys/my` | Own surveys |
| GET | `/api/surveys` | ADMIN / OWNER |
| GET | `/api/dashboard/summary` | ADMIN / OWNER |
| GET | `/api/analytics/recommendations` | ADMIN / OWNER; Python service required |
| GET | `/api/analytics/demand` | ADMIN / OWNER; Python service required |

## 6. Example requests

### Register
`POST /api/auth/register`

```json
{
  "username": "Demo User",
  "email": "demo@example.com",
  "password": "StrongPassword123",
  "phone": "9876543210",
  "age": 24,
  "location": "TELANGANA",
  "language": "TELUGU"
}
```

### Login
`POST /api/auth/login`

```json
{
  "email": "demo@example.com",
  "password": "StrongPassword123"
}
```

### Create category (ADMIN/OWNER)
`POST /api/categories`

```json
{
  "categoryName": "Grains",
  "description": "Staple food products"
}
```

### Create product (ADMIN/OWNER)
`POST /api/products`

```json
{
  "productName": "Rice",
  "categoryId": 1,
  "stock": 100,
  "price": 65.00,
  "description": "One kilogram pack"
}
```

### Record sale
`POST /api/sales`

```json
{
  "productId": 1,
  "quantity": 2,
  "sellingPrice": 65.00,
  "location": "TELANGANA",
  "language": "TELUGU"
}
```

The authenticated user's ID is taken from the JWT principal, not accepted from the request body. Stock is decremented in the same database transaction as the sale insert. Product uses JPA `@Version` optimistic locking; concurrent stock conflicts should be handled/retried by the client or a later service enhancement.

### Submit survey
`POST /api/surveys`

```json
{
  "personName": "Sample Respondent",
  "personPhoneNo": "9876543210",
  "location": "TELANGANA",
  "language": "TELUGU"
}
```

## 7. Important integration notes

- The `Location` and `Language` enums are starter values. Align them with the exact dropdown values used by your React frontend and Python analytics service before integration.
- Python is expected to expose `GET /api/analytics/recommendations` and `GET /api/analytics/demand` by default. Change `PYTHON_SERVICE_URL` or the path environment variables if your FastAPI routes differ.
- CORS currently permits localhost development origins. Restrict this to your deployed frontend origin before deployment.
- The JWT fallback secret in `application.properties` is for local testing only. Always set a private strong `JWT_SECRET` outside source control.
- No timestamps have been added to the user, product, category, or survey entities. `saleDate` is the actual date/time of a sale.
- This is a hackathon starter backend, not a security-audited production system. Add pagination, audit logging, rate limiting, database migrations, stronger deployment secrets, and tests before production.
