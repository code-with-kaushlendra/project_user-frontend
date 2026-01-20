/**
 * API Configuration
 * Update YOUR_API_URL with your hosted API endpoint
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export async function fetchProfile() {
  const response = await fetch(`${API_BASE_URL}/api`)
  if (!response.ok) {
    throw new Error('Failed to fetch profile')
  }
  return response.json()
}

export async function fetchProjects(skill?: string) {
  const url = new URL(`${API_BASE_URL}/api`)
  if (skill) {
    url.searchParams.append('skill', skill)
  }
  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error('Failed to fetch projects')
  }
  return response.json()
}

export async function searchProjects(query: string) {
  const url = new URL(`${API_BASE_URL}/api/projects/search`)
  url.searchParams.append('q', query)
  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error('Failed to search projects')
  }
  return response.json()
}
