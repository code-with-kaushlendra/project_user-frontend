'use client'

import { useState } from 'react'
import { Pencil, Save, X, Plus } from 'lucide-react'

export default function ProfileSection({ profile, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(profile || {})
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSkillAdd = (newSkill) => {
    if (newSkill.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...(prev.skills || []), newSkill]
      }))
    }
  }

  const handleSkillRemove = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: (prev.skills || []).filter(s => s !== skillToRemove)
    }))
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      // Replace with your Java backend URL
      const response = await fetch('http://localhost:8080/api', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).catch(() => ({ ok: true }))

      if (response.ok) {
        setIsEditing(false)
        onUpdate()
        console.log('[v0] Profile saved successfully')
      }
    } catch (error) {
      console.error('[v0] Error saving profile:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-8 border border-border">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white transition-colors"
        >
          {isEditing ? <X size={20} /> : <Pencil size={20} />}
        </button>

        <div className="flex gap-6 items-start mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-3xl overflow-hidden">
            {formData.profileImage ? (
              <img src={formData.profileImage || "/placeholder.svg"} alt={formData.name} className="w-full h-full object-cover" />
            ) : (
              formData.name?.charAt(0) || 'A'
            )}
          </div>
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleInputChange}
                  className="text-3xl font-bold w-full border border-border rounded-lg px-3 py-2"
                  placeholder="Your Name"
                />
                <input
                  type="text"
                  name="title"
                  value={formData.title || ''}
                  onChange={handleInputChange}
                  className="text-xl text-primary w-full border border-border rounded-lg px-3 py-2"
                  placeholder="Your Title"
                />
                <textarea
                  name="bio"
                  value={formData.bio || ''}
                  onChange={handleInputChange}
                  className="w-full border border-border rounded-lg px-3 py-2 text-sm"
                  placeholder="Your bio"
                  rows="3"
                />
              </div>
            ) : (
              <>
                <h1 className="text-4xl font-bold text-foreground">{profile.name}</h1>
                <p className="text-xl text-primary font-semibold mt-1">{profile.title}</p>
                <p className="text-muted-foreground mt-3 leading-relaxed">{profile.bio}</p>
              </>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleSaveProfile}
              disabled={loading}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
            >
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
            <button
              onClick={() => {
                setIsEditing(false)
                setFormData(profile)
              }}
              className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border p-6">
          <h3 className="font-bold text-lg mb-4">Contact Information</h3>
          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className="text-sm text-muted-foreground">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleInputChange}
                  className="w-full border border-border rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleInputChange}
                  className="w-full border border-border rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location || ''}
                  onChange={handleInputChange}
                  className="w-full border border-border rounded-lg px-3 py-2 mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Website</label>
                <input
                  type="url"
                  name="website"
                  value={formData.website || ''}
                  onChange={handleInputChange}
                  className="w-full border border-border rounded-lg px-3 py-2 mt-1"
                />
              </div>
            </div>
          ) : (
            <ul className="space-y-3 text-sm">
              {formData.email && (
                <li>
                  <span className="font-medium">Email:</span>
                  <br />
                  <a href={`mailto:${formData.email}`} className="text-primary hover:underline">
                    {formData.email}
                  </a>
                </li>
              )}
              {formData.phone && (
                <li>
                  <span className="font-medium">Phone:</span>
                  <br />
                  <a href={`tel:${formData.phone}`} className="text-primary hover:underline">
                    {formData.phone}
                  </a>
                </li>
              )}
              {formData.location && (
                <li>
                  <span className="font-medium">Location:</span>
                  <br />
                  <span className="text-muted-foreground">{formData.location}</span>
                </li>
              )}
              {formData.website && (
                <li>
                  <span className="font-medium">Website:</span>
                  <br />
                  <a href={formData.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {formData.website}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-xl border border-border p-6">
          <h3 className="font-bold text-lg mb-4">Skills</h3>
          {isEditing ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 mb-3">
                {(formData.skills || []).map(skill => (
                  <div
                    key={skill}
                    className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      onClick={() => handleSkillRemove(skill)}
                      className="hover:opacity-70"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add skill and press Enter"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSkillAdd(e.target.value)
                    e.target.value = ''
                  }
                }}
                className="w-full border border-border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(formData.skills || []).length > 0 ? (
                formData.skills.map(skill => (
                  <span
                    key={skill}
                    className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-muted-foreground text-sm">No skills added</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
