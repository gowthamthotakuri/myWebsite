# Portfolio Website - Full Stack

A professional portfolio website showcasing Java development expertise, projects, and experience. Built with React.js frontend and Spring Boot backend.

## Project Structure

```
portfolio/
├── backend/                 # Spring Boot REST API
│   ├── src/
│   │   ├── main/java/
│   │   │   └── com/portfolio/
│   │   │       ├── controller/     # REST Controllers
│   │   │       ├── service/        # Business Logic
│   │   │       ├── model/          # Entity Models
│   │   │       ├── repository/     # Data Access Layer
│   │   │       └── PortfolioBackendApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── pom.xml
│
└── frontend/                # React Frontend
    ├── src/
    │   ├── components/
    │   │   ├── common/      # Navbar, Footer
    │   │   └── sections/    # Hero, About, Skills, Projects, Experience
    │   ├── services/        # API Services
    │   ├── styles/          # Global CSS
    │   ├── App.jsx
    │   └── index.jsx
    ├── public/
    │   └── index.html
    └── package.json
```

## Features

### Frontend (React.js)
- **Responsive Design**: Mobile-first, professional layout
- **Smooth Navigation**: Scroll-based navigation with smooth transitions
- **Sections**:
  - Hero section with stats and CTA buttons
  - About section showcasing expertise
  - Skills section with proficiency indicators
  - Projects section with filtering
  - Experience section with timeline
  - Contact footer with social links

### Backend (Spring Boot)
- **RESTful APIs** for Projects, Experience, and Skills
- **Database Models** for efficient data management
- **CORS Configuration** for frontend integration
- **Service Layer** for business logic
- **Repository Pattern** for data access

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL
- Maven

### Frontend
- React 18.3.1
- React Router
- Axios for API calls
- React Icons
- Framer Motion for animations
- CSS3 with modern features

## Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.8+

### Backend Setup

1. **Create Database**
   ```sql
   CREATE DATABASE portfolio_db;
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Build and run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   Backend will run on `http://localhost:8080/api`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/{id}` - Get single project
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Experience
- `GET /api/experiences` - Get all experiences
- `GET /api/experiences/current` - Get current experience
- `GET /api/experiences/{id}` - Get single experience
- `POST /api/experiences` - Create experience
- `PUT /api/experiences/{id}` - Update experience
- `DELETE /api/experiences/{id}` - Delete experience

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/category/{category}` - Get skills by category
- `GET /api/skills/{id}` - Get single skill
- `POST /api/skills` - Create skill
- `PUT /api/skills/{id}` - Update skill
- `DELETE /api/skills/{id}` - Delete skill

## Database Schema

### Projects Table
- id (PK)
- title, description, detailedDescription
- technologiesUsed, projectUrl, githubUrl
- imageUrl, startDate, endDate
- isFeatured, highlights
- createdAt

### Experience Table
- id (PK)
- company, position
- startDate, endDate
- description, achievements
- isCurrent, location

### Skills Table
- id (PK)
- name, category
- proficiencyLevel, description
- displayOrder, iconClass

## Key Features Implemented

1. **Performance Optimization**: Backend demonstrates 83% performance improvement through SQL optimization
2. **Security**: JWT-based authentication ready (can be integrated)
3. **Scalability**: Microservices-ready architecture with Spring Boot
4. **User Experience**: Responsive, smooth animations, accessible design
5. **Data Management**: Clean repository pattern and service layer

## Customization

### Update Your Information
Edit the mock data in the React components:
- `Hero.jsx` - Personal info and stats
- `About.jsx` - About section content
- `Skills.jsx` - Skills and proficiencies
- `Projects.jsx` - Project details
- `Experience.jsx` - Work experience

### API Integration
Replace mock data with actual API calls in component `useEffect` hooks:
```javascript
useEffect(() => {
  projectAPI.getAllProjects()
    .then(res => setProjects(res.data))
    .catch(err => console.error(err));
}, []);
```

## Deployment

### Backend (Spring Boot)
- Package as JAR: `mvn package`
- Deploy to Azure, AWS, Heroku, or any Java hosting

### Frontend (React)
- Build: `npm run build`
- Deploy to Netlify, Vercel, GitHub Pages, or any static host

## Future Enhancements

- [ ] Admin dashboard for content management
- [ ] Blog section for technical articles
- [ ] Email contact form with backend integration
- [ ] Analytics and tracking
- [ ] Dark mode toggle
- [ ] Download resume functionality
- [ ] Search functionality
- [ ] Comments on projects

## License

This project is open source and available under the MIT License.

## Contact

**Thotakuri Gowtham**
- Email: gowthamthotakuri24@gmail.com
- LinkedIn: https://linkedin.com/in/gowtham-thotakuri
- GitHub: https://github.com/gowthamthotakuri
- Phone: +91-9182799271
