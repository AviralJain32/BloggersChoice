import React from 'react'
import { Container } from '../components'
import PostForm from '../components/post-form/PostForm'

const AddPost = () => {
    return (
        <div className="w-full py-8">
            <Container>
                <PostForm />
            </Container>
        </div>
    )
}

export default AddPost
