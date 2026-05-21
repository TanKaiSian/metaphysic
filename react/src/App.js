import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { BrowserRouter, Routes, Route, Switch, Redirect } from "react-router-dom";
// import axios from "axios";
// import { buyerCompanyBasedUrl } from "./shared/route.js";
// import { encrypt } from "./shared/global.js";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeaderBar from "./components/Headerbar";
import Footer from "./components/Footer";
import Login from "./pages/auth/Login";
import YiJingRoute from "./pages/yijing/YiJingRoute";
import MobileSearch from "./pages/yijing/MobileSearch.jsx";
import AdsComponent from "components/AdsComponent";
import ToastContainer from "./components/Toast";
import CalendarRoute from "./pages/calendar/CalendarRoute";
import QimenRoute from "./pages/qimen/QimenRoute";
import BaziRoute from "pages/bazi/BaziRoute";
import FengshuiRoute from "pages/fengshui/FengshuiRoute";
import ArticleRoute from "pages/article/ArticleRoute";

const App = () => {
	const [user, setUser] = useState (
		JSON.parse(localStorage.getItem("Auth")) || false
	);

	useEffect(() => {
        setUser(JSON.parse(localStorage.getItem('Auth')) || false)

		// Use listener instead of pure useEffect (watch) due to iframe
        window.addEventListener('storage', storageEventHandler, false);

    }, []);

	function storageEventHandler() {
        setUser(JSON.parse(localStorage.getItem('Auth')) || false)
    }

    return (
        <BrowserRouter>
			<ToastContainer />
			<Header />
			<div>
				<Navbar/>
				<>
					<div className="yin-yang-bg"></div>
					<div className="main-wrapper">
						<div className="row margin-lr-0 margin-tb-10 max-width">
							<div className="col-md-2 long-ads-wrapper">
								<div className="long-ads-container">
									<AdsComponent dataAdSlot='4676116100' />
								</div>
							</div>
							<Routes>
								<Route
									path="/"
									element={<Dashboard/>}
								/>
								<Route
									path="/yi_jing/*"
									element={<YiJingRoute/>}
								/>
								<Route
									path="/calendar/*"
									element={<CalendarRoute/>}
								/>
								<Route
									path="/bazi/*"
									element={<BaziRoute/>}
								/>
								<Route
									path="/fengshui/*"
									element={<FengshuiRoute/>}
								/>
								<Route
									path="/article/*"
									element={<ArticleRoute/>}
								/>
								<Route
									path="/qimen/*"
									element={<QimenRoute/>}
								/>
							</Routes>
							<div className="col-md-2 long-ads-wrapper">
								<div className="long-ads-container">
									<AdsComponent dataAdSlot='4676116100' />
								</div>
							</div>
						</div>
					</div>
				</>
			</div>
		</BrowserRouter>
    )
}

export default App;