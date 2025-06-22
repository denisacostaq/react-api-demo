import React, { useState } from "react";
import { createPost } from "../services/post-service.js";

export default function PostForm({posts, setPosts}) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const clearForm = () => {
        setTitle("");
        setBody("");
    };
    const handleOnSubmit = (event) => {
        event.preventDefault();
        createPost({title, body})
            .then(response => response.data)
            .then(data => {
                setPosts([data, ...posts]);
                clearForm();
            });
    };
    return (
        <form onSubmit={handleOnSubmit}>
            <div>Title</div>
            <input type="text" value={title} onChange = {(e) => setTitle(e.target.value)}></input>
            <div>Body</div>
            <textarea value={body} onChange = {(e) => setBody(e.target.value)}></textarea>
            <button type="submit">Add</button>
        </form>
    )
}