import React, { useEffect, useState } from 'react'
import { Container, Postcard } from '../components'
import Service from '../appwrite/config'
import { Button } from '../components'

const AllPosts = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true)
            try {
                const response = await Service.getPosts()
                if (response) {
                    setPosts(response.documents)
                }
            } catch (error) {
                console.error('Error fetching posts:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    // Filter and search posts
    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesFilter = filterStatus === 'all' || post.status === filterStatus
        return matchesSearch && matchesFilter
    })

    if (loading) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                        <h2 className="text-xl font-semibold text-secondary-700">Loading posts...</h2>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-8">
            <Container>
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-secondary-900 mb-2">
                        All Blog Posts
                    </h1>
                    <p className="text-secondary-600">
                        Discover and read amazing content from our community
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="mb-8 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search posts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-10"
                            />
                            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="input-field max-w-xs"
                        >
                            <option value="all">All Posts</option>
                            <option value="active">Published</option>
                            <option value="inactive">Drafts</option>
                        </select>
                        
                        <div className="text-sm text-secondary-600">
                            {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} found
                        </div>
                    </div>
                </div>

                {/* Posts Grid */}
                {filteredPosts.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                            {searchTerm || filterStatus !== 'all' ? 'No posts found' : 'No posts yet'}
                        </h3>
                        <p className="text-secondary-600 mb-6">
                            {searchTerm || filterStatus !== 'all' 
                                ? 'Try adjusting your search or filter criteria.' 
                                : 'Be the first to create a blog post!'
                            }
                        </p>
                        {!searchTerm && filterStatus === 'all' && (
                            <Button onClick={() => window.location.href = '/add-post'}>
                                Create Your First Post
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredPosts.map((post) => (
                            <div key={post.$id} className="animate-fade-in">
                                <Postcard {...post} />
                            </div>
                        ))}
                    </div>
                )}
            </Container>
        </div>
    )
}

export default AllPosts

