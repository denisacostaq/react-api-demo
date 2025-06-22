
import React, { useEffect, useState } from "react";
import { getPosts, deletePost } from "../services/post-service.js";
import PostForm from "./post-form.js";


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

    const handleDelete = (id) => {
        deletePost(id)
            .then(response => {
                setPosts(posts.filter(post => post.id !== id));
            });
    };

    return (
        <div>
            <h1>Posts</h1>
            <PostForm posts={posts} setPosts={setPosts}/>
            <ul>
                {
                    posts.map(post => (
                        <li key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>
                            <button onClick={() => handleDelete(post.id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
};