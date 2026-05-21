import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import AdsComponent from "components/AdsComponent";

const Dashboard = () => {
	const {t} = useTranslation('common');
    return (
		<div className="col-md-8">
			<div className="dashboard-content-container">
				<p >
					{t('dashboard_p1')}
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
			</div>
			<div className="dashboard-button-div">
				<Link to="/yi_jing">
					<button className="dashboardRedirectButton">{t('yi_jing')}</button>
				</Link>
				<Link to="/qimen">
					<button className="dashboardRedirectButton">{t('qi_men')}</button>
				</Link>
				<Link to="/bazi">
					<button className="dashboardRedirectButton">{t('bazi')}</button>
				</Link>
				<Link to="/calendar">
					<button className="dashboardRedirectButton">{t('ze_ri')}</button>
				</Link>
				<Link to="/fengshui">
					<button className="dashboardRedirectButton">{t('feng_shui')}</button>
				</Link>
			</div>
		</div>
    );
}

export default Dashboard