import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";

const BaziDashboard = () => {
	const {t} = useTranslation(['bazi']);
    return (
		<div className="col-md-8">
			<div className="dashboard-content-container">
				<p dangerouslySetInnerHTML={{ __html: t("dashboard_p1") }}>
				
				</p>
				<p>
					{t('dashboard_p2')}
				</p>
				<p>
					{t('dashboard_p3')}
				</p>
				<p>
					{t('dashboard_p4')}
				</p>
				<p>
					{t('dashboard_p5')}
				</p>
				<p>
					{t('dashboard_p6')}
				</p>
				<p>
					{t('dashboard_p7')}
				</p>
			</div>
			<div className="dashboard-button-div">
				<Link to="/bazi/form">
					<button className="dashboardRedirectButton">{t('bazi_plotter')}</button>
				</Link>
				<Link to="/bazi/lib">
					<button className="dashboardRedirectButton">{t('bazi_info')}</button>
				</Link>
				<Link to="/">
					<button className="dashboardRedirectButton">{t('back')}</button>
				</Link>
			</div>
		</div>
    );
}

export default BaziDashboard