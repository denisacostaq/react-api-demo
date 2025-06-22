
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
    return <></>
};