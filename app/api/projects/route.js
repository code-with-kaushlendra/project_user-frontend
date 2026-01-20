// Backend API Configuration
// Replace these URLs with your Java backend endpoints

const JAVA_BACKEND_URL = process.env.JAVA_BACKEND_URL || 'http://localhost:8080'

// Mock projects data for development
const mockProjects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration, inventory management, and admin dashboard. Features include product filtering, shopping cart, and order tracking.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    url: 'https://example-ecommerce.com',
    image: 'https://images.unsplash.com/photo-1460925895917-adf4e5e7d9db?w=400&h=250&fit=crop'
  },
  {
    id: 2,
    name: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with data visualization and custom reports. Built with D3.js and TypeScript, featuring live data updates via WebSocket connections.',
    skills: ['React', 'D3.js', 'TypeScript', 'AWS'],
    url: 'https://example-analytics.com',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
  },
  {
    id: 3,
    name: 'Mobile Task Manager',
    description: 'Cross-platform task management app with real-time sync and collaborative features. Supports offline mode, push notifications, and team collaboration.',
    skills: ['React Native', 'Firebase', 'JavaScript'],
    url: 'https://example-tasks.com',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop'
  },
  {
    id: 4,
    name: 'Video Streaming Platform',
    description: 'Scalable video streaming platform with adaptive bitrate streaming, user authentication, and recommendation engine. Handles millions of concurrent users.',
    skills: ['React', 'Node.js', 'FFmpeg', 'AWS S3'],
    url: 'https://example-videos.com',
    image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d0d?w=400&h=250&fit=crop'
  },
  {
    id: 5,
    name: 'Social Network API',
    description: 'REST API for a social networking platform with user authentication, posts, comments, and likes. Includes comprehensive documentation and rate limiting.',
    skills: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    url: 'https://example-social.com',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop'
  },
  {
    id: 6,
    name: 'Machine Learning Pipeline',
    description: 'End-to-end ML pipeline for predictive analytics with data preprocessing, model training, and automated deployment. Integrates with cloud services for scalability.',
    skills: ['Python', 'TensorFlow', 'Docker', 'AWS'],
    url: 'https://example-ml.com',
    image: 'https://images.unsplash.com/photo-1555949519-2f4a424e76a0?w=400&h=250&fit=crop'
  }
]

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const skill = searchParams.get('skill')

    // Try to call your Java backend first
    let url = `${JAVA_BACKEND_URL}/api/projects`
    if (skill) {
      url += `?skill=${encodeURIComponent(skill)}`
    }

    const response = await fetch(url, {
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

    // Return filtered mock data if backend not available
    let projects = mockProjects
    if (skill) {
      projects = projects.filter(p => (p.skills || []).includes(skill))
    }

    return new Response(JSON.stringify(projects), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Error fetching projects:', error)
    return new Response(JSON.stringify(mockProjects), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()

    // Try to call your Java backend first
    const response = await fetch(`${JAVA_BACKEND_URL}/api/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).catch(() => null)

    if (response && response.ok) {
      const data = await response.json()
      return new Response(JSON.stringify(data), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Return the data with a mock ID if backend not available
    const created = {
      id: Date.now(),
      ...body
    }

    return new Response(JSON.stringify(created), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Error creating project:', error)
    return new Response(JSON.stringify({ error: 'Failed to create project' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
