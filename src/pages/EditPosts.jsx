import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container } from '../components'
import PostForm from '../components/post-form/PostForm'
import appwriteService from '../appwrite/config'

const EditPost = () => {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { slug } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true)
            try {
                if (slug) {
                    const postData = await appwriteService.getPost(slug)
                    if (postData) {
                        setPost(postData)
                    } else {
                        setError('Post not found')
                    }
                } else {
                    setError('Invalid post ID')
                }
            } catch (error) {
                console.error('Error fetching post:', error)
                setError('Failed to load post')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [slug])

    if (loading) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                        <h2 className="text-xl font-semibold text-secondary-700">Loading post...</h2>
                    </div>
                </Container>
            </div>
        )
    }

    if (error) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="text-center">
                        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                            {error}
                        </h3>
                        <p className="text-secondary-600 mb-6">
                            The post you're looking for doesn't exist or you don't have permission to edit it.
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className="btn-primary"
                        >
                            Back to Posts
                        </button>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-8">
            <Container>
                <PostForm post={post} />
            </Container>
        </div>
    )
}

export default EditPost
