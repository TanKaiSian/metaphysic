import React from "react";
import ArticlePost from "./ArticlePost.jsx";
import ArticleList from "./ArticleList.jsx";
import { Routes, Route } from "react-router-dom";

const ArticleRoute = () => {

    return (
	
        <Routes>
            <Route path="/" element={<ArticleList />} />
            <Route path="/:id" element={<ArticlePost />} />
        </Routes>

    )
	
};

export default ArticleRoute;