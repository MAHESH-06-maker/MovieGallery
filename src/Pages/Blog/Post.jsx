
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import databaseService from "../../appwrite/config";
import parse from "html-react-parser";
import DOMPurify from "dompurify";
import { Button, Container } from "../../components";
import { useSelector } from "react-redux";

const Post = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    const userData = useSelector((state) => state.auth.userData);

    const isAuther =
        post && userData
            ? userData.$id === post.userId
            : false;

    useEffect(() => {
        if (!id) return;

        databaseService
            .getPost(id)
            .then((post) => {
                if (post) {
                    setPost(post);
                }
            })
            .finally(() => setLoading(false));
    }, [id]);

    // ==========================================
    // LOADING
    // ==========================================
    if (loading) {
        return (
            <div
                className="w-full min-h-[80vh] py-6 sm:py-8"
                style={{
                    backgroundColor: "var(--color-cream)",
                    fontFamily: "var(--font-main)",
                }}
            >
                <Container>
                    <div className="flex items-center justify-center gap-3 py-20">
                        <div
                            className="mm-pulse"
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                backgroundColor:
                                    "var(--color-terracotta)",
                            }}
                        />

                        <p
                            style={{
                                fontFamily: "var(--font-main)",
                                fontWeight: 700,
                                fontSize: "0.85rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "var(--color-charcoal)",
                            }}
                        >
                            Loading…
                        </p>
                    </div>
                </Container>
            </div>
        );
    }

    // ==========================================
    // POST NOT FOUND
    // ==========================================
    if (!post) {
        return (
            <div
                className="w-full min-h-[80vh] py-6 sm:py-8"
                style={{
                    backgroundColor: "var(--color-cream)",
                    fontFamily: "var(--font-main)",
                }}
            >
                <Container>
                    <p
                        className="py-20 text-center"
                        style={{
                            fontFamily: "var(--font-main)",
                            fontWeight: 800,
                            fontSize: "clamp(1.2rem, 4vw, 1.5rem)",
                            color: "var(--color-charcoal)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                        }}
                    >
                        Post not found.
                    </p>
                </Container>
            </div>
        );
    }

    // ==========================================
    // DELETE POST
    // ==========================================
    const deletePost = () => {
        databaseService.deletePost(post.$id).then((status) => {
            if (status) {
                databaseService.deleteFile(post.featuredImage);
                navigate("/blogHome");
            }
        });
    };

    const sanitizedContent = DOMPurify.sanitize(post.content);

    // ==========================================
    // MAIN POST
    // ==========================================
    return (
        <div
            className="
                w-full
                min-h-[80vh]
                py-4
                sm:py-6
                lg:py-8
            "
            style={{
                backgroundColor: "var(--color-cream)",
                fontFamily: "var(--font-main)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* ==================================
                GEOMETRIC ACCENT
            ================================== */}
            <div
                className="hidden sm:block"
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 160,
                    height: 160,
                    borderBottom: "80px solid transparent",
                    borderRight:
                        "160px solid rgba(217,80,48,0.05)",
                    pointerEvents: "none",
                }}
            />

            <Container>
                <div
                    className="
                        relative
                        z-[1]
                        w-full
                        max-w-5xl
                        mx-auto
                    "
                >
                    <article className="w-full min-w-0">

                        {/* ==================================
                            FEATURED IMAGE
                        ================================== */}
                        {post.featuredImage && (
                            <div
                                className="
                                    w-full
                                    overflow-hidden
                                    mb-6
                                    sm:mb-8
                                "
                                style={{
                                    border:
                                        "2px solid var(--color-cream-border)",
                                }}
                            >
                                <img
                                    src={databaseService.getFileView(
                                        post.featuredImage
                                    )}
                                    alt={post.title}
                                    className="
                                        block
                                        w-full
                                        h-auto
                                        max-h-[500px]
                                        object-cover
                                    "
                                />
                            </div>
                        )}

                        {/* ==================================
                            TITLE
                        ================================== */}
                        <h1
                            className="
                                mb-3
                                sm:mb-4
                                pb-3
                                sm:pb-4
                            "
                            style={{
                                fontFamily: "var(--font-main)",
                                fontWeight: 800,
                                fontSize:
                                    "clamp(1.6rem, 5vw, 2.6rem)",
                                lineHeight: 1.1,
                                color:
                                    "var(--color-charcoal)",
                                textTransform: "uppercase",
                                letterSpacing: "-0.01em",
                                borderBottom:
                                    "3px solid var(--color-terracotta)",
                            }}
                        >
                            {post.title}
                        </h1>

                        {/* ==================================
                            AUTHOR ACTIONS
                        ================================== */}

                        {/* ==================================
                            AUTHOR ACTIONS
                        ================================== */}
                        {isAuther && (
                            <div
                                className="
                                flex
                                items-center
                                justify-end
                                gap-3
                                mb-6
                                sm:mb-8
                            "
                            >
                                {/* EDIT BUTTON */}
                                <Button
                                    onClick={() => navigate(`/editPost/${id}`)}
                                    style={{
                                        backgroundColor: "var(--color-sage)",
                                        color: "var(--color-cream)",
                                        fontFamily: "var(--font-main)",
                                        fontWeight: 800,
                                        fontSize: "0.8rem",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                        padding: "0.65rem 1.25rem",
                                        border: "2px solid var(--color-sage)",
                                        cursor: "pointer",
                                        minWidth: "90px",
                                        transition:
                                            "background-color 0.2s, transform 0.15s, box-shadow 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "var(--color-sage-dark)";
                                        e.currentTarget.style.transform =
                                            "translateY(-2px)";
                                        e.currentTarget.style.boxShadow =
                                            "4px 4px 0 var(--color-charcoal)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "var(--color-sage)";
                                        e.currentTarget.style.transform = "none";
                                        e.currentTarget.style.boxShadow = "none";
                                    }}
                                >
                                    Edit
                                </Button>

                                {/* DELETE BUTTON */}
                                <Button
                                    onClick={deletePost}
                                    style={{
                                        backgroundColor: "var(--color-terracotta)",
                                        color: "var(--color-cream)",
                                        fontFamily: "var(--font-main)",
                                        fontWeight: 800,
                                        fontSize: "0.8rem",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                        padding: "0.65rem 1.25rem",
                                        border: "2px solid var(--color-terracotta)",
                                        cursor: "pointer",
                                        minWidth: "90px",
                                        transition:
                                            "background-color 0.2s, transform 0.15s, box-shadow 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "var(--color-terracotta-dark)";
                                        e.currentTarget.style.transform =
                                            "translateY(-2px)";
                                        e.currentTarget.style.boxShadow =
                                            "4px 4px 0 var(--color-charcoal)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "var(--color-terracotta)";
                                        e.currentTarget.style.transform = "none";
                                        e.currentTarget.style.boxShadow = "none";
                                    }}
                                >
                                    Delete
                                </Button>
                            </div>
                        )}


                        {/* ==================================
                            POST CONTENT
                        ================================== */}
                        <div
                            className="
                                prose
                                prose-sm
                                sm:prose-base
                                max-w-none
                                overflow-hidden
                            "
                            style={{
                                fontFamily:
                                    "var(--font-main)",
                                color:
                                    "var(--color-charcoal)",
                                lineHeight: 1.75,
                                fontSize:
                                    "clamp(0.92rem, 2vw, 1rem)",
                                overflowWrap: "break-word",
                                wordBreak: "break-word",
                            }}
                        >
                            {parse(sanitizedContent)}
                        </div>
                    </article>
                </div>
            </Container>
        </div>
    );
};

export default Post;

