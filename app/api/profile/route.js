// Backend API Configuration
// Replace these URLs with your Java backend endpoints

const JAVA_BACKEND_URL = process.env.JAVA_BACKEND_URL || 'http://localhost:8080'

// Mock profile data for development
const mockProfile = {
  id: 1,
  name: 'John Developer',
  title: 'Full Stack Software Engineer',
  bio: 'Passionate about building scalable web applications with modern technologies. Specializing in React, Node.js, and cloud architecture.',
  email: 'john@example.com',
  location: 'San Francisco, CA',
  website: 'https://example.com',
  phone: '+1 (555) 123-4567',
  profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker', 'REST APIs', 'GraphQL'],
  experience: [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      duration: '2022 - Present',
      description: 'Led development of microservices architecture. Mentored junior developers and improved code quality by 40%.'
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'StartUp Inc',
      duration: '2020 - 2022',
      description: 'Built and maintained React frontend and Node.js backend. Implemented CI/CD pipelines using GitHub Actions.'
    },
    {
      id: 3,
      title: 'Junior Developer',
      company: 'Web Solutions Ltd',
      duration: '2019 - 2020',
      description: 'Developed and maintained web applications. Collaborated with designers to implement responsive UI.'
    }
  ]
}

export async function GET() {
  try {
    // Try to call your Java backend first
    const response = await fetch(`${JAVA_BACKEND_URL}/api/profile`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    }).catch(() => null)

    if (response && response.ok) {
      const data = await response.json()
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Return mock data if backend not available
    return new Response(JSON.stringify(mockProfile), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Error fetching profile:', error)
    return new Response(JSON.stringify(mockProfile), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

export async function PUT(request) {
  try {
    const body = await request.json()

    // Try to call your Java backend first
    const response = await fetch(`${JAVA_BACKEND_URL}/api/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).catch(() => null)

    if (response && response.ok) {
      const data = await response.json()
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Return the data as-is if backend not available (mock mode)
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Error updating profile:', error)
    return new Response(JSON.stringify({ error: 'Failed to update profile' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
