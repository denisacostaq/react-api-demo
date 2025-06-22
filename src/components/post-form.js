import React, { useState, useEffect } from "react";
import { createPost, updatePost } from "../services/post-service.js";

export default function PostForm({posts, setPosts, editingPost, setEditingPost}) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    useEffect(() => {
        if (editingPost) {
            setTitle(editingPost.title);
            setBody(editingPost.body);
        } else {
            clearForm();
        }
    }, [editingPost]);

    const clearForm = () => {
        setTitle("");
        setBody("");
    };
    const handleOnSubmit = (event) => {
        event.preventDefault();
        if (editingPost) {
            updatePost(editingPost.id, {title, body})
                .then(response => response.data)
                .then(data => {
                    setPosts(posts.map(post => post.id === data.id ? data : post));
                    clearForm();
                    setEditingPost(null);
                });
        } else {
            createPost({title, body})
                .then(response => response.data)
                .then(data => {
                    setPosts([data, ...posts]);
                    clearForm();
                    setEditingPost(null);
                });
        }
    };
    return (
        <form onSubmit={handleOnSubmit}>
            <div>Title</div>
            <input type="text" value={title} onChange = {(e) => setTitle(e.target.value)}></input>
            <div>Body</div>
            <textarea value={body} onChange = {(e) => setBody(e.target.value)}></textarea>
            <button type="submit">{ editingPost ? "Update" : "Create" }</button>
        </form>
    )
}