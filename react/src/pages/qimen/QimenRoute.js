import React from "react";
import QimenDashboard from "./QimenDashboard.jsx";
import QimenHourBasic from "./QimenHourBasic.jsx";
import QimenDestinyForm from "./QimenDestinyForm.jsx";
import { Routes, Route } from "react-router-dom";

const QimenRoute = () => {

    return (
	
        <Routes>
            <Route path="/" element={<QimenDashboard />} />
			<Route path="/chart" element={<QimenHourBasic />} />
			<Route path="/destinyForm" element={<QimenDestinyForm />} />
        </Routes>

    )
	
};

export default QimenRoute;