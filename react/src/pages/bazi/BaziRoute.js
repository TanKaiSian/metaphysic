import React from "react";
import BaziForm from "./BaziForm.jsx";
import BaziChart from "./BaziChart.jsx";
import BaziLib from "./BaziLib.jsx";
import BaziPost from "./BaziPost.jsx";
import BaziDashboard from "./BaziDashboard.jsx";
import { Routes, Route } from "react-router-dom";

const BaziRoute = () => {

    return (
	
        <Routes>
			<Route path="/" element={<BaziDashboard />} />
            <Route path="/form" element={<BaziForm />} />
            <Route path="/chart" element={<BaziChart />} />
            <Route path="/lib" element={<BaziLib />} />
            <Route path="/lib/:id" element={<BaziPost />} />
        </Routes>

    )
	
};

export default BaziRoute;