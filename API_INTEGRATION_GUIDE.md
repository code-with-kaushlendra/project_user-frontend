# Portfolio Platform - API Integration Guide

## Overview
This is a professional portfolio frontend application with full CRUD functionality. It's designed to work with a Java backend API. The application includes mock data by default, making it easy to develop and test locally before connecting to your backend.

## Frontend Features
- ✨ **Professional Profile Management** - Create, read, and update candidate profile
- 📁 **Project Showcase** - Add, edit, delete, and filter projects by skills
- 🎯 **Skill-based Filtering** - Filter projects by specific technologies
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⚡ **Real-time Updates** - Changes reflected instantly on the UI
- 🎨 **Modern UI** - Professional, clean, and polished interface

## Architecture

### Frontend Stack
- **React 19** with Next.js 16 App Router
- **Tailwind CSS** for styling
- **Lucide Icons** for beautiful icons
- **Fetch API** for HTTP requests

### Mock Data
The app includes comprehensive mock data that's served when your Java backend is not available:
- Complete profile with skills and experience
- 6 sample projects with descriptions and skills
- Automatic fallback to mock data if backend is unreachable

## Backend Integration

### Java Backend URLs

Replace `http://localhost:8080` with your actual Java backend server URL.

**Environment Variable:**
```
JAVA_BACKEND_URL=http://your-java-backend-server:8080
```

### API Endpoints

#### 1. **GET /api/profile**
Fetch candidate profile information

**Response:**
```json
{
  "id": 1,
  "name": "John Developer",
  "title": "Full Stack Software Engineer",
  "bio": "Passionate about building...",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "location": "San Francisco, CA",
  "website": "https://example.com",
  "profileImage": "https://...",
  "skills": ["React", "Node.js", "TypeScript", "PostgreSQL"],
  "experience": [
    {
      "id": 1,
      "title": "Senior Software Engineer",
      "company": "Tech Corp",
      "duration": "2022 - Present",
      "description": "Led development..."
    }
  ]
}
```

#### 2. **PUT /api/profile**
Update candidate profile information

**Request:**
```json
{
  "id": 1,
  "name": "John Developer",
  "title": "Full Stack Software Engineer",
  "bio": "Updated bio...",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "location": "San Francisco, CA",
  "website": "https://example.com",
  "profileImage": "https://...",
  "skills": ["React", "Node.js", "TypeScript"],
  "experience": [...]
}
```

**Response:** Updated profile object

#### 3. **GET /api/projects**
Fetch all projects with optional skill filtering

**Query Parameters:**
- `skill` (optional): Filter projects by skill (e.g., `?skill=React`)

**Response:**
```json
[
  {
    "id": 1,
    "name": "E-Commerce Platform",
    "description": "A full-stack e-commerce...",
    "skills": ["React", "Node.js", "PostgreSQL", "Stripe"],
    "url": "https://example-ecommerce.com",
    "image": "https://..."
  },
  {
    "id": 2,
    "name": "Analytics Dashboard",
    "description": "Real-time analytics...",
    "skills": ["React", "D3.js", "TypeScript", "AWS"],
    "url": "https://example-analytics.com",
    "image": "https://..."
  }
]
```

#### 4. **POST /api/projects**
Create a new project

**Request:**
```json
{
  "name": "New Project",
  "description": "Project description...",
  "skills": ["React", "Node.js"],
  "url": "https://project-url.com",
  "image": "https://image-url.com/image.jpg"
}
```

**Response:** Created project object with `id`

#### 5. **DELETE /api/projects/:id**
Delete a specific project

**Path Parameters:**
- `id`: Project ID

**Response:**
```json
{
  "success": true
}
```

## Implementation Examples

### Example Java Backend Controllers

#### ProfileController.java
```java
@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    
    @GetMapping
    public ResponseEntity<Profile> getProfile() {
        Profile profile = profileService.getProfile();
        return ResponseEntity.ok(profile);
    }
    
    @PutMapping
    public ResponseEntity<Profile> updateProfile(@RequestBody Profile profile) {
        Profile updated = profileService.updateProfile(profile);
        return ResponseEntity.ok(updated);
    }
}
```

#### ProjectController.java
```java
@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    
    @GetMapping
    public ResponseEntity<List<Project>> getProjects(
        @RequestParam(required = false) String skill) {
        List<Project> projects = projectService.getProjects(skill);
        return ResponseEntity.ok(projects);
    }
    
    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project) {
        Project created = projectService.createProject(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok().build();
    }
}
```

## Testing with Mock Data

The application works perfectly with mock data for testing and development:

1. **Run the frontend** - The app will automatically use mock data if backend is unavailable
2. **Test all features** - Create, read, update, and filter projects
3. **Verify functionality** - Ensure all UI interactions work as expected
4. **Then connect backend** - Replace mock URLs with your actual Java backend endpoints

## Switching to Your Java Backend

### Step 1: Set Environment Variable
Add to your `.env.local` or Vercel environment variables:
```
JAVA_BACKEND_URL=http://your-java-backend.com:8080
```

### Step 2: Update API URLs in Components
The app already uses the environment variable. Just ensure your Java backend implements the same endpoints.

### Step 3: CORS Configuration
Your Java backend should allow requests from your frontend domain. Example using Spring Boot:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:3000", "https://your-domain.com")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .allowedHeaders("*")
                    .allowCredentials(true);
            }
        };
    }
}
```

## File Structure

```
app/
├── page.jsx                 # Main portfolio page
├── api/
│   ├── profile/
│   │   └── route.js        # Profile endpoints
│   └── projects/
│       ├── route.js        # Projects endpoints
│       └── [id]/
│           └── route.js    # Project deletion
├── layout.jsx              # Root layout
└── globals.css             # Global styles

components/
├── Navigation.jsx          # Tab navigation
├── ProfileSection.jsx      # Profile edit/view
├── ProjectsSection.jsx     # Projects CRUD
└── LoadingSpinner.jsx      # Loading state
```

## Features Implemented

### Profile Management
- ✅ View profile with avatar, name, title, bio
- ✅ Edit profile information (name, title, bio, contact details)
- ✅ Manage skills (add/remove)
- ✅ View experience timeline
- ✅ Save changes to backend

### Project Management
- ✅ Display all projects with images and descriptions
- ✅ Filter projects by skill
- ✅ Create new projects with skills
- ✅ Edit project descriptions
- ✅ Delete projects
- ✅ View project links

### UI/UX
- ✅ Professional gradient background
- ✅ Responsive grid layouts
- ✅ Smooth transitions and hover effects
- ✅ Loading spinner
- ✅ Error handling
- ✅ Sticky navigation
- ✅ Professional footer with social links

## Troubleshooting

### Mock Data Not Showing
If you see empty states:
1. Check browser console for errors
2. Ensure the environment is loaded correctly
3. Clear browser cache and reload

### Backend Connection Issues
If backend isn't responding:
1. Verify your Java backend is running on the correct port
2. Check CORS configuration in your backend
3. Review network tab in browser DevTools
4. Check server logs for errors

### Styling Issues
If styles look broken:
1. Verify Tailwind CSS is properly compiled
2. Check that globals.css is imported in layout
3. Clear Next.js cache: `rm -rf .next`

## Deployment

### Deploy to Vercel
```bash
vercel --env JAVA_BACKEND_URL=https://your-backend.com
```

### Deploy to Other Platforms
Ensure environment variable is set for your backend URL.

## Security Considerations
- Never expose sensitive data in frontend code
- Use environment variables for backend URLs
- Implement authentication on your Java backend
- Validate and sanitize all user inputs
- Use HTTPS in production
- Implement rate limiting on backend
- Add CSRF protection if needed

## Support
For issues with the frontend, check the console logs. For backend issues, check your Java server logs.

## License
This project is provided as-is for integration with your Java backend.
