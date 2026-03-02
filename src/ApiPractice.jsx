import { useState, useEffect } from 'react'
import axios from 'axios'
import './ApiPractice.css'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function ApiPractice() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)
  
  // Form states
  const [formTitle, setFormTitle] = useState('')
  const [formBody, setFormBody] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [deleting, setDeleting] = useState(null)

  // Fetch posts on component mount
  useEffect(() => {
    document.title = 'API Functionality'
    fetchPosts()
  }, [])

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [successMessage])

  const fetchPosts = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(`${API_URL}?_limit=5`)
      setPosts(response.data)
    } catch (err) {
      setError('Failed to fetch posts: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formTitle.trim() || !formBody.trim()) {
      setError('Please fill in all fields')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      if (editingId) {
        // PUT request for update
        const response = await axios.put(`${API_URL}/${editingId}`, {
          title: formTitle,
          body: formBody,
          userId: 1
        })
        // Replace the post in the list
        setPosts(posts.map(post => post.id === editingId ? response.data : post))
        setSuccessMessage('Post updated successfully!')
        setEditingId(null)
      } else {
        // POST request for new post
        const response = await axios.post(API_URL, {
          title: formTitle,
          body: formBody,
          userId: 1
        })
        // Add new post to the beginning of list
        setPosts([response.data, ...posts])
        setSuccessMessage('Post created successfully!')
      }
      setFormTitle('')
      setFormBody('')
    } catch (err) {
      setError('Failed to ' + (editingId ? 'update' : 'create') + ' post: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (post) => {
    setFormTitle(post.title)
    setFormBody(post.body)
    setEditingId(post.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return
    }

    setDeleting(postId)
    setError(null)

    try {
      await axios.delete(`${API_URL}/${postId}`)
      setPosts(posts.filter(post => post.id !== postId))
      setSuccessMessage('Post deleted successfully!')
    } catch (err) {
      setError('Failed to delete post: ' + err.message)
    } finally {
      setDeleting(null)
    }
  }

  const handleCancel = () => {
    setFormTitle('')
    setFormBody('')
    setEditingId(null)
  }

  return (
    <div className="page-container">
      <h1>API Functionality</h1>

      {/* Display Messages */}
      {loading && <div className="alert alert-loading">Loading posts...</div>}
      {error && <div className="alert alert-error">⚠️ {error}</div>}
      {successMessage && <div className="alert alert-success">✓ {successMessage}</div>}

      {/* Form Section */}
      <div className="api-form-section">
        <h2>{editingId ? 'Edit Post' : 'Create New Post'}</h2>
        <form onSubmit={handleSubmit} className="api-form">
          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              id="title"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="Enter post title"
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Body:</label>
            <textarea
              id="body"
              value={formBody}
              onChange={(e) => setFormBody(e.target.value)}
              placeholder="Enter post body"
              rows="4"
              disabled={submitting}
            />
          </div>

          <div className="form-buttons">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
            >
              {submitting ? 'Processing...' : editingId ? 'Update Post' : 'Create Post'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={submitting}
                className="btn-secondary"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Posts List Section */}
      <div className="api-posts-section">
        <h2>Posts ({posts.length})</h2>
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet. Create one above!</p>
        ) : (
          <div className="posts-table-container">
            <table className="posts-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Body</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="post-row">
                    <td className="post-id">{post.id}</td>
                    <td className="post-title">{post.title}</td>
                    <td className="post-body">{post.body?.substring(0, 50)}...</td>
                    <td className="post-actions">
                      <button
                        onClick={() => handleEdit(post)}
                        className="btn-edit"
                        disabled={submitting || deleting !== null}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        disabled={deleting === post.id || submitting}
                        className="btn-delete"
                      >
                        {deleting === post.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ApiPractice
