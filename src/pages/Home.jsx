import React, { useEffect, useState } from 'react'
import Service from '../appwrite/config'
import { Container, Postcard } from '../components'
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom'
import { Button } from '../components'

const Home = () => {
    const navigate = useNavigate()
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const userData = useSelector((state) => state.auth.userdata);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true)
            try {
                if (userData) {
                    const response = await Service.getPostByID(userData.$id)
                    if (response) {
                        setPosts(response.documents);
                    }
                }
            } catch (error) {
                console.error('Error fetching posts:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [userData])

    // Loading state
    if (loading) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                        <h2 className="text-xl font-semibold text-secondary-700">Loading your posts...</h2>
                    </div>
                </Container>
            </div>
        )
    }

    // Not logged in state
    if (!userData) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                                Welcome to BlogHub
                            </h1>
                            <p className="text-lg text-secondary-600 mb-8">
                                Sign in to start reading and creating amazing blog posts
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button 
                                    onClick={() => navigate('/login')}
                                    size="lg"
                                >
                                    Sign In
                                </Button>
                                <Button 
                                    variant="outline"
                                    onClick={() => navigate('/signup')}
                                    size="lg"
                                >
                                    Create Account
                                </Button>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    // No posts state
    if (posts.length === 0) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                                Ready to start writing?
                            </h1>
                            <p className="text-lg text-secondary-600 mb-8">
                                Create your first blog post and share your thoughts with the world
                            </p>
                            <Button 
                                onClick={() => navigate('/add-post')}
                                size="lg"
                            >
                                Create Your First Post
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    // Posts grid
    return (
        <div className="w-full py-8">
            <Container>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-secondary-900 mb-2">
                        Your Blog Posts
                    </h1>
                    <p className="text-secondary-600">
                        Manage and view all your published posts
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {posts.map((post) => (
                        <div key={post.$id} className="animate-fade-in">
                            <Postcard {...post} />
                        </div>
                    ))}
                </div>
                
                <div className="mt-12 text-center">
                    <Button 
                        onClick={() => navigate('/add-post')}
                        variant="outline"
                        size="lg"
                    >
                        Create New Post
                    </Button>
                </div>
            </Container>
        </div>
    )
}

export default Home