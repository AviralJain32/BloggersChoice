import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "../../components";
import appwriteService from "../../appwrite/config.js";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    
    const { register, handleSubmit, watch, setValue, control, getValues, formState: { errors } } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userdata);

    const submit = async (data) => {
        setLoading(true);
        try {
            if (post) {
                // Update existing post
                const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

                if (file) {
                    appwriteService.deleteFile(post.featuredImage);
                }

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : post.featuredImage,
                });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            } else {
                // Create new post
                const file = await appwriteService.uploadFile(data.image[0]);

                if (file) {
                    const fileId = file.$id;
                    data.featuredImage = fileId;
                    const dbPost = await appwriteService.createPost({ ...data, userid: userData.$id });

                    if (dbPost) {
                        navigate(`/post/${dbPost.$id}`);
                    }
                }
            }
        } catch (error) {
            console.error('Error saving post:', error);
        } finally {
            setLoading(false);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    // Handle image preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const statusOptions = [
        { value: "active", label: "Published" },
        { value: "inactive", label: "Draft" }
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary-900 mb-2">
                    {post ? 'Edit Post' : 'Create New Post'}
                </h1>
                <p className="text-secondary-600">
                    {post ? 'Update your blog post content and settings.' : 'Share your thoughts with the world.'}
                </p>
            </div>

            <form onSubmit={handleSubmit(submit)} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <Input
                            label="Post Title"
                            placeholder="Enter your post title"
                            error={errors.title?.message}
                            required
                            {...register("title", { 
                                required: "Title is required",
                                minLength: {
                                    value: 5,
                                    message: "Title must be at least 5 characters"
                                }
                            })}
                        />
                        
                        <Input
                            label="URL Slug"
                            placeholder="post-url-slug"
                            error={errors.slug?.message}
                            required
                            {...register("slug", { 
                                required: "Slug is required",
                                pattern: {
                                    value: /^[a-z0-9-]+$/,
                                    message: "Slug can only contain lowercase letters, numbers, and hyphens"
                                }
                            })}
                            onInput={(e) => {
                                setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                            }}
                        />
                        
                        <RTE 
                            label="Post Content" 
                            name="content" 
                            control={control} 
                            defaultValue={getValues("content")}
                            error={errors.content?.message}
                            required
                        />
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="card p-6">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4">Post Settings</h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                                        Featured Image
                                        {!post && <span className="text-red-500 ml-1">*</span>}
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/png, image/jpg, image/jpeg, image/gif, image/webp"
                                        className="input-field"
                                        onChange={handleImageChange}
                                        {...register("image", { 
                                            required: !post ? "Featured image is required" : false 
                                        })}
                                    />
                                    {errors.image && (
                                        <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
                                    )}
                                </div>

                                {/* Image Preview */}
                                {(imagePreview || post?.featuredImage) && (
                                    <div className="mt-4">
                                        <img
                                            src={imagePreview || appwriteService.getFilePreview(post.featuredImage)}
                                            alt="Preview"
                                            className="w-full h-48 object-cover rounded-lg border border-secondary-200"
                                        />
                                    </div>
                                )}

                                <Select
                                    label="Publication Status"
                                    options={statusOptions}
                                    error={errors.status?.message}
                                    required
                                    {...register("status", { required: "Status is required" })}
                                />
                            </div>
                        </div>

                        <div className="card p-6">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-4">Actions</h3>
                            
                            <div className="space-y-3">
                                <Button 
                                    type="submit" 
                                    className="w-full"
                                    loading={loading}
                                    disabled={loading}
                                >
                                    {loading ? 'Saving...' : (post ? 'Update Post' : 'Publish Post')}
                                </Button>
                                
                                <Button 
                                    type="button" 
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => navigate('/')}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}