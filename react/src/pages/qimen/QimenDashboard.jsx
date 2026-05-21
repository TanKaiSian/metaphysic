import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import AdsComponent from "components/AdsComponent";

const QimenDashboard = () => {
	const {t} = useTranslation(['qimen']);
    return (
		<div className="col-md-8">
			<div className="dashboard-button-div">
				<Link to="/qimen/destinyForm">
					<button className="dashboardRedirectButton">{t('qimen_destiny_chart')}</button>
				</Link>
				<Link to="/qimen/chart">
					<button className="dashboardRedirectButton">{t('qimen_forecast_chart')}</button>
				</Link>
				<Link to="/">
					<button className="dashboardRedirectButton">{t('back')}</button>
				</Link>
			</div>
		</div>
    );
}

export default QimenDashboard