import React from "react";
import FengshuiDashboard from "./FengshuiDashboard.jsx";
import { Routes, Route } from "react-router-dom";

const FengshuiRoute = () => {

    return (
	
        <Routes>
            <Route path="/" element={<FengshuiDashboard />} />
        </Routes>

    )
	
};

export default FengshuiRoute;