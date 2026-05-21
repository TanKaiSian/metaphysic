import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import AdsComponent from "components/AdsComponent";

const DateSelectionDashboard = () => {
	const {t} = useTranslation('common');
    return (
		<div className="col-md-8">
			<div className="dashboard-content-container-center">
				<h1 >
					{t('coming_soon')}
				</h1>
			</div>
			<div className="dashboard-button-div">
				<Link to="/">
					<button className="dashboardRedirectButton">{t('back_home')}</button>
				</Link>
			</div>
		</div>
    );
}

export default DateSelectionDashboard