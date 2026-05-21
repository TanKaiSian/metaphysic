import React from "react";
import DateSelectionDashboard from "./DateSelectionDashboard.jsx";
import SolarTerm from "./SolarTerm.jsx";
import { Routes, Route } from "react-router-dom";

const CalendarRoute = () => {

    return (
	
        <Routes>
            <Route path="/" element={<DateSelectionDashboard />} />
            <Route path="/term" element={<SolarTerm />} />
        </Routes>

    )
	
};

export default CalendarRoute;