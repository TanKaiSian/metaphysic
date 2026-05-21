import React from "react";
import MobileVerify from "./MobileVerify.jsx";
import MobileSearch from "./MobileSearch.jsx";
import YiJingDashboard from "./YiJingDashboard.jsx";
import { Routes, Route } from "react-router-dom";

const YiJingRoute = () => {

    return (
	
        <Routes>
            <Route path="/" element={<YiJingDashboard />} />
            <Route path="/verify" element={<MobileVerify />} />
			<Route path="/search" element={<MobileSearch />} />
        </Routes>

    )
	
};

export default YiJingRoute;