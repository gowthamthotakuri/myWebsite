# Development setup guide for Portfolio Website

## Initial Setup

### 1. Backend Preparation
```bash
cd backend

# Create local MySQL database
mysql -u root -p
> CREATE DATABASE portfolio_db;
> exit

# Update application.properties with your MySQL password

# Build the project
mvn clean install

# Run the backend
mvn spring-boot:run
```

### 2. Frontend Preparation
```bash
cd frontend

# Copy environment template
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm start
```

## Development Workflow

1. Backend runs on: `http://localhost:8080/api`
2. Frontend runs on: `http://localhost:3000`
3. Both servers support hot reload/restart

## Database Setup (Optional - if not using auto-create)

```sql
-- Create database
CREATE DATABASE portfolio_db;
USE portfolio_db;

-- Projects table
CREATE TABLE projects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    detailed_description TEXT,
    technologies_used TEXT,
    project_url VARCHAR(255),
    github_url VARCHAR(255),
    image_url VARCHAR(255),
    start_date DATE,
    end_date DATE,
    is_featured BOOLEAN DEFAULT false,
    highlights TEXT,
    created_at DATE,
    INDEX idx_featured (is_featured)
);

-- Experience table
CREATE TABLE experience (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    start_date VARCHAR(50),
    end_date VARCHAR(50),
    description TEXT,
    achievements TEXT,
    is_current BOOLEAN DEFAULT false,
    location VARCHAR(255),
    INDEX idx_current (is_current)
);

-- Skills table
CREATE TABLE skills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    proficiency_level VARCHAR(50),
    description TEXT,
    display_order INT,
    icon_class VARCHAR(100),
    INDEX idx_category (category)
);
```

## Testing APIs

Use curl or Postman to test endpoints:

```bash
# Get all projects
curl http://localhost:8080/api/projects

# Get health status
curl http://localhost:8080/api/health

# Get all skills
curl http://localhost:8080/api/skills
```

## Production Build

### Frontend
```bash
cd frontend
npm run build
# Output in 'build' folder - ready to deploy
```

### Backend
```bash
cd backend
mvn clean package
# Output: backend/target/portfolio-backend-1.0.0.jar
```

## Deployment Checklist

- [ ] Update database connection strings
- [ ] Update CORS settings for production domain
- [ ] Set secure MySQL user and password
- [ ] Update API_BASE_URL in frontend .env
- [ ] Remove debug logging
- [ ] Update profile information in components
- [ ] Download and place resume file
- [ ] Test all API endpoints
- [ ] Verify responsive design on mobile

## Common Issues & Solutions

### Port already in use
```bash
# Frontend on different port
PORT=3001 npm start

# Backend on different port
# Update application.properties: server.port=8081
```

### CORS Errors
- Check backend CORS settings match frontend URL
- Restart backend after changes

### Database Connection
- Verify MySQL is running
- Check connection string in application.properties
- Ensure database exists

## Performance Tips

1. Backend: Use connection pooling (enabled by default)
2. Frontend: Lazy load components for better performance
3. Database: Add indexes for frequently queried columns
4. Caching: Implement Spring Cache for API responses

## Next Steps

1. Start with running the project locally
2. Customize content in components
3. Add more projects and experience
4. Deploy to production (Azure, AWS, Netlify, Vercel)
