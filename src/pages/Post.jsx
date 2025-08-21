import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userdata);
    const isAuthor = post && userData ? post.userid === userData.$id : false;

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true);
            try {
                if (slug) {
                    const postData = await appwriteService.getPost(slug);
                    if (postData) {
                        setPost(postData);
                    } else {
                        navigate("/");
                    }
                } else {
                    navigate("/");
                }
            } catch (error) {
                console.error('Error fetching post:', error);
                navigate("/");
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug, navigate]);

    const deletePost = async () => {
        if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
            try {
                const status = await appwriteService.deletePost(post.$id);
                if (status) {
                    await appwriteService.deleteFile(post.featuredImage);
                    navigate("/");
                }
            } catch (error) {
                console.error('Error deleting post:', error);
            }
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="py-12">
                <Container>
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                        <h2 className="text-xl font-semibold text-secondary-700">Loading post...</h2>
                    </div>
                </Container>
            </div>
        );
    }

    if (!post) {
        return null;
    }

    return (
        <div className="py-8">
            <Container>
                <article className="max-w-4xl mx-auto">
                    {/* Hero Image */}
                    <div className="relative mb-8">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-96 object-cover object-center rounded-xl shadow-medium"
                        />
                        
                        {/* Author Actions */}
                        {isAuthor && (
                            <div className="absolute top-4 right-4 flex space-x-2">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button variant="secondary" size="sm">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Edit
                                    </Button>
                                </Link>
                                <Button variant="danger" size="sm" onClick={deletePost}>
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Article Header */}
                    <header className="mb-8">
                        <div className="mb-4">
                            <span className="text-sm text-secondary-500 font-medium">
                                {formatDate(post.$createdAt)}
                            </span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4 leading-tight">
                            {post.title}
                        </h1>
                        
                        {isAuthor && (
                            <div className="flex items-center space-x-2 text-sm text-secondary-600">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span>Published by you</span>
                            </div>
                        )}
                    </header>

                    {/* Article Content */}
                    <div className="prose prose-lg max-w-none">
                        <div className="text-secondary-700 leading-relaxed text-lg">
                            {parse(post.content)}
                        </div>
                    </div>

                    {/* Article Footer */}
                    <footer className="mt-12 pt-8 border-t border-secondary-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link to="/">
                                    <Button variant="ghost" size="sm">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                        </svg>
                                        Back to Posts
                                    </Button>
                                </Link>
                            </div>
                            
                            {isAuthor && (
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-secondary-500">Post Actions:</span>
                                    <Link to={`/edit-post/${post.$id}`}>
                                        <Button variant="outline" size="sm">
                                            Edit Post
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </footer>
                </article>
            </Container>
        </div>
    );
}
