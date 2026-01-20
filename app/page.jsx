'use client'

import { useState, useEffect } from 'react'
import ProfileSection from '@/components/ProfileSection'
import ProjectsSection from '@/components/ProjectsSection'
import Navigation from '@/components/Navigation'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('about')
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfileData()
  }, [])

  const fetchProfileData = async () => {
    setLoading(true)
    try {
      // Replace with your Java backend URL
      const profileRes = await fetch('http://localhost:8080/api', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }).catch(() => {
        // Return mock data if backend not available
        return { ok: true, json: async () => mockProfile }
      })

      if (profileRes.ok) {
        const profileData = await profileRes.json()
        setProfile(profileData)
      }

      const projectsRes = await fetch('http://localhost:8080/api/projects', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }).catch(() => {
        return { ok: true, json: async () => mockProjects }
      })

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json()
        setProjects(Array.isArray(projectsData) ? projectsData : [])
      }
    } catch (error) {
      console.log('[v0] Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Portfolio</h1>
            <p className="text-muted-foreground text-sm">Your Professional Profile</p>
          </div>
          <button
            onClick={fetchProfileData}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm"
          >
            Refresh
          </button>
        </div>
      </header>

      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {activeTab === 'about' && profile && (
          <ProfileSection profile={profile} onUpdate={fetchProfileData} />
        )}
        {activeTab === 'projects' && (
          <ProjectsSection projects={projects} onUpdate={fetchProfileData} />
        )}
        {activeTab === 'experience' && profile && (
          <ExperienceSection profile={profile} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Social</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">LinkedIn</a></li>
                <li><a href="#" className="hover:text-foreground">GitHub</a></li>
                <li><a href="#" className="hover:text-foreground">Twitter</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Projects</a></li>
                <li><a href="#" className="hover:text-foreground">Resume</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: contact@portfolio.com</li>
                <li>Phone: +1 (555) 123-4567</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Your Name. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ExperienceSection({ profile }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Experience</h2>
      </div>

      {profile.experience && profile.experience.length > 0 ? (
        <div className="space-y-6">
          {profile.experience.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                  {exp.duration}
                </span>
              </div>
              <p className="text-muted-foreground mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No experience added yet</p>
        </div>
      )}
    </div>
  )
}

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
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      duration: '2022 - Present',
      description: 'Led development of microservices architecture. Mentored junior developers and improved code quality.'
    },
    {
      title: 'Full Stack Developer',
      company: 'StartUp Inc',
      duration: '2020 - 2022',
      description: 'Built and maintained React frontend and Node.js backend. Implemented CI/CD pipelines.'
    }
  ]
}

const mockProjects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration, inventory management, and admin dashboard.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    url: 'https://example-ecommerce.com',
    image: 'https://images.unsplash.com/photo-1460925895917-adf4e5e7d9db?w=400&h=250&fit=crop'
  },
  {
    id: 2,
    name: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with data visualization and custom reports.',
    skills: ['React', 'D3.js', 'TypeScript', 'AWS'],
    url: 'https://example-analytics.com',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
  },
  {
    id: 3,
    name: 'Mobile Task Manager',
    description: 'Cross-platform task management app with real-time sync and collaborative features.',
    skills: ['React Native', 'Firebase', 'JavaScript'],
    url: 'https://example-tasks.com',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop'
  }
]
