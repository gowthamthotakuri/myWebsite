# Portfolio Backend - Spring Boot

REST API backend for the portfolio website built with Spring Boot and MySQL.

## Quick Start

### Prerequisites
- Java 17+
- MySQL 8.0+
- Maven 3.8+

### Setup & Run

1. **Create Database**
   ```sql
   CREATE DATABASE portfolio_db;
   ```

2. **Build**
   ```bash
   mvn clean install
   ```

3. **Run**
   ```bash
   mvn spring-boot:run
   ```

4. **Access API**
   ```
   http://localhost:8080/api
   ```

## Architecture

### Layer Structure
- **Controller Layer**: REST endpoints handling HTTP requests
- **Service Layer**: Business logic and data processing
- **Repository Layer**: Database access using JPA
- **Model Layer**: Entity definitions

## Key Components

### Controllers
- `ProjectController` - Project CRUD operations
- `ExperienceController` - Experience management
- `SkillController` - Skills management
- `HealthController` - Health checks

### Services
- `ProjectService` - Project business logic
- `ExperienceService` - Experience logic
- `SkillService` - Skills logic

### Models
- `Project` - Project entity with relationships
- `Experience` - Experience entity
- `Skill` - Skill entity

## Configuration

Edit `application.properties` for:
- Database URL
- Port number
- CORS settings
- Logging levels

## Best Practices Implemented

1. **Clean Code**: Separation of concerns with clear layers
2. **SOLID Principles**: Single responsibility, dependency injection
3. **Database Optimization**: Proper indexing and query optimization
4. **Error Handling**: Consistent error responses
5. **Documentation**: Javadoc and clear method names

## Performance Features

- Connection pooling
- Caching ready (can integrate Spring Cache)
- Query optimization with custom repositories
- Async/parallel processing ready

## Security Considerations

- CORS configured for frontend
- Input validation ready
- SQL injection prevention via JPA
- JWT integration ready
- DPoP implementation ready

## Testing

Run tests with:
```bash
mvn test
```

## API Documentation

See main README.md for API endpoints and request/response examples.
