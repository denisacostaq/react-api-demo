
import React, { useEffect, useState } from "react";
import { getPosts } from "../services/post-service.js";


export default function Posts() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        console.log("Load Posts");
    }, []);
    return <></>
};