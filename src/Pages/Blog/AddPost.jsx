import React from "react";
import PostForm from "../../components/Post/PostForm";
import { Container } from "../../components";

function AddPost() {
    return (
        <div
            className="min-h-[80vh] py-4 sm:py-6 lg:py-8"
            style={{
                backgroundColor: "var(--color-cream)",
            }}
        >
            <Container>
                <PostForm />
            </Container>
        </div>
    );
}

export default AddPost;