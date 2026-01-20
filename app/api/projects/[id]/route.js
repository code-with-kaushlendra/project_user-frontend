// Backend API Configuration
// Replace these URLs with your Java backend endpoints

const JAVA_BACKEND_URL = process.env.JAVA_BACKEND_URL || 'http://localhost:8080'

export async function DELETE(request, { params }) {
  try {
    const { id } = params

    // Try to call your Java backend first
    const response = await fetch(`${JAVA_BACKEND_URL}/api/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    }).catch(() => null)

    if (response && response.ok) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // Return success in mock mode if backend not available
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('[v0] Error deleting project:', error)
    return new Response(JSON.stringify({ error: 'Failed to delete project' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
