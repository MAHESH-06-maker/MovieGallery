import React, { useEffect, useState } from "react";
import { Container } from "../../components";
import PostCard from "../../components/PostCard";
import databaseService from "../../appwrite/config";
import { useSelector } from "react-redux";
import { Query } from "appwrite";


function AllPosts() {
    const [posts, setPosts] = useState([]);
    const userData = useSelector((state) => (state.auth.userData))

    useEffect(() => {
        databaseService.getPosts([Query.equal("userId", userData.$id)]).then((posts) => {
            if (posts && posts.rows) {
                setPosts(posts.rows)
            }
        })
    }, [])

    if (posts.length === 0) {
        return (
            <main style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto 1rem', display: 'block', opacity: 0.3 }}>
                        <circle cx="40" cy="40" r="36" stroke="var(--color-charcoal)" strokeWidth="3" />
                        <circle cx="40" cy="40" r="12" stroke="var(--color-charcoal)" strokeWidth="3" />
                        <circle cx="40" cy="40" r="4" fill="var(--color-charcoal)" />
                    </svg>
                    <p style={{ fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '1.75rem', color: 'var(--color-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        No post found
                    </p>
                </div>
            </main>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)', position: 'relative', overflow: 'hidden' }} className="w-full py-8">
            {/* Geometric accent */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: 120, height: 120, borderTop: '60px solid transparent', borderLeft: '120px solid rgba(232,168,37,0.06)', pointerEvents: 'none' }} />

            <Container>
                {/* Heading */}
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ textAlign: "center", fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: 'var(--color-charcoal)', textTransform: 'uppercase', letterSpacing: '-0.01em', margin: 0 }}>
                        My Posts
                    </h1>
                    <div style={{ display: 'flex', justifyContent: "center", alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-terracotta)' }} />
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--color-terracotta)' }} />
                        <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-terracotta)' }} />
                    </div>
                </div>

                <div
                    className={`flex flex-wrap ${posts.length === 1 ? 'justify-center' : ''}`}
                    style={{ position: 'relative', zIndex: 1 }}
                >
                    {posts.map((post) => (
                        <div
                            key={post.$id}
                            className="w-full p-2 md:w-1/2 lg:w-1/2"
                        >
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts