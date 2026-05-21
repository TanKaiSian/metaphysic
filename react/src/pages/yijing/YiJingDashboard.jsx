import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import AdsComponent from "components/AdsComponent";

const YiJingDashboard = () => {
	const {t} = useTranslation('common');
    return (
		<div className="col-md-8">
			<div className="dashboard-content-container">
				<p >
					{t('yijing_p1')}
				</p>
				<p>
					{t('yijing_p2')}
				</p>
				<p>
					{t('yijing_p3')}
				</p>
				<p>
					{t('yijing_p4')}
				</p>
				<p>
					{t('yijing_p5')}
				</p>
			</div>
			<div className="dashboard-button-div">
				<Link to="/yi_jing/verify">
					<button className="dashboardRedirectButton">{t('number_divination')}</button>
				</Link>
				<Link to="/yi_jing/search">
					<button className="dashboardRedirectButton">{t('number_search')}</button>
				</Link>
				<Link to="/">
					<button className="dashboardRedirectButton">{t('back_home')}</button>
				</Link>
			</div>
		</div>
    );
}

export default YiJingDashboard