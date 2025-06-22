
import React, { useEffect, useState } from "react";
import { getPosts } from "../services/post-service.js";


export default function Posts() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        getPosts()
            .then(response => response.data)
            .then(data => setPosts(data))
            .catch((err) => {
                console.log(err);
            });
    }, []);
    return (
        <div>
            <h1>Posts</h1>
            <ul>
                {
                    posts.map(post => (
                        <li key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
};