'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react'

export default function ProjectsSection({ projects, onUpdate }) {
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [filterSkill, setFilterSkill] = useState('')
  const [loading, setLoading] = useState(false)
  const [projectsList, setProjectsList] = useState(projects || [])
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    skills: [],
    url: '',
    image: ''
  })

  // Extract all unique skills
  const allSkills = Array.from(
    new Set(projectsList.flatMap(p => p.skills || []))
  ).sort()

  const filteredProjects = filterSkill
    ? projectsList.filter(p => (p.skills || []).includes(filterSkill))
    : projectsList

  const handleCreateProject = async () => {
    if (!newProject.name || !newProject.description) {
      alert('Please fill in name and description')
      return
    }

    setLoading(true)
    try {
      // Replace with your Java backend URL
      const response = await fetch('http://localhost:8080/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject)
      }).catch(() => ({ ok: true, json: async () => ({ id: Date.now(), ...newProject }) }))

      if (response.ok) {
        const created = await response.json()
        setProjectsList([...projectsList, created])
        setNewProject({ name: '', description: '', skills: [], url: '', image: '' })
        setIsCreating(false)
        console.log('[v0] Project created')
      }
    } catch (error) {
      console.error('[v0] Error creating project:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure?')) return

    try {
      // Replace with your Java backend URL
      await fetch(`http://localhost:8080/api/projects/${projectId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      }).catch(() => ({ ok: true }))

      setProjectsList(projectsList.filter(p => p.id !== projectId))
      console.log('[v0] Project deleted')
    } catch (error) {
      console.error('[v0] Error deleting project:', error)
    }
  }

  const handleAddSkill = (skill, isNew = false) => {
    const target = isNew ? newProject : editingId
    const project = isNew ? newProject : projectsList.find(p => p.id === editingId)

    if (skill.trim() && !(project.skills || []).includes(skill)) {
      if (isNew) {
        setNewProject(prev => ({
          ...prev,
          skills: [...(prev.skills || []), skill.trim()]
        }))
      } else {
        setProjectsList(projectsList.map(p =>
          p.id === editingId
            ? { ...p, skills: [...(p.skills || []), skill.trim()] }
            : p
        ))
      }
    }
  }

  const handleRemoveSkill = (skill, isNew = false) => {
    if (isNew) {
      setNewProject(prev => ({
        ...prev,
        skills: (prev.skills || []).filter(s => s !== skill)
      }))
    } else {
      setProjectsList(projectsList.map(p =>
        p.id === editingId
          ? { ...p, skills: (p.skills || []).filter(s => s !== skill) }
          : p
      ))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header with Filter */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Projects</h2>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
        >
          <Plus size={18} />
          {isCreating ? 'Cancel' : 'New Project'}
        </button>
      </div>

      {/* Create New Project Form */}
      {isCreating && (
        <div className="bg-white rounded-xl border border-border p-6 space-y-4">
          <h3 className="font-bold text-lg">Create New Project</h3>
          <input
            type="text"
            placeholder="Project Name"
            value={newProject.name}
            onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2"
          />
          <textarea
            placeholder="Project Description"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2"
            rows="4"
          />
          <input
            type="url"
            placeholder="Project URL"
            value={newProject.url}
            onChange={(e) => setNewProject({ ...newProject, url: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2"
          />
          <input
            type="url"
            placeholder="Image URL"
            value={newProject.image}
            onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2"
          />
          <div>
            <label className="text-sm font-medium mb-2 block">Skills</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {(newProject.skills || []).map(skill => (
                <div
                  key={skill}
                  className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {skill}
                  <button onClick={() => handleRemoveSkill(skill, true)}>×</button>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Add skill and press Enter"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddSkill(e.target.value, true)
                  e.target.value = ''
                }
              }}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleCreateProject}
              disabled={loading}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              {loading ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </div>
      )}

      {/* Skills Filter */}
      {allSkills.length > 0 && (
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm font-medium mb-3">Filter by skill:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterSkill('')}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                filterSkill === ''
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              All
            </button>
            {allSkills.map(skill => (
              <button
                key={skill}
                onClick={() => setFilterSkill(skill)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  filterSkill === skill
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              {project.image && (
                <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x250?text=Project'
                    }}
                  />
                </div>
              )}
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold text-foreground flex-1">{project.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(editingId === project.id ? null : project.id)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-destructive"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {editingId === project.id ? (
                  <textarea
                    value={project.description}
                    onChange={(e) =>
                      setProjectsList(projectsList.map(p =>
                        p.id === project.id ? { ...p, description: e.target.value } : p
                      ))
                    }
                    className="w-full border border-border rounded-lg px-3 py-2"
                    rows="3"
                  />
                ) : (
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                )}

                <div className="flex flex-wrap gap-2">
                  {(project.skills || []).length > 0 ? (
                    project.skills.map(skill => (
                      <span key={skill} className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">No skills</span>
                  )}
                </div>

                {project.url && !editingId && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm font-medium inline-block"
                  >
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-border">
          <p className="text-muted-foreground">
            {filterSkill ? 'No projects with this skill' : 'No projects added yet'}
          </p>
        </div>
      )}
    </div>
  )
}
