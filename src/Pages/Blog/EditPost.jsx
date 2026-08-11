import React, { useState, useEffect } from "react";
import { Container } from "../../components";
import PostForm from "../../components/Post/PostForm";
import databaseService from "../../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";

const EditPost = () => {
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            databaseService.getPost(id).then((post) => {
                if (post) {
                    setPost(post);
                }
            });
        }
        else {
            navigate("/blogHome")
        }
    }, [id, navigate])

    if (post) {
        return (
            <div className="py-8" style={{ backgroundColor: 'var(--color-cream)', minHeight: '80vh' }}>
                <Container>
                    <PostForm post={post} />
                </Container>
            </div>
        )
    }

    return null;
}

export default EditPost;