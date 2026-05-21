import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { axiosPost } from "../../shared/axios.js";
import { solarTermUrl } from "../../shared/route.js"

const SolarTerm = () => {
	
	const [searchYear, setsearchYear] = useState('');
	const [searchResult, setSearchResult] = useState(null);
	const {t} = useTranslation('common');

	const handleSubmit = (e) => {
		e.preventDefault();
		// handle search logic here
		axiosPost(solarTermUrl, {"searchYear":searchYear}, (onSuccess) => {
			console.log(onSuccess['data']);
			if (onSuccess && onSuccess['data']) setSearchResult(onSuccess['data']);
		},
		(onFail) => {

			console.log("search fail");
			console.log(onFail);
		});
		
	};

	return (
		<div className="col-md-8">
			<div className="mobile-verify-container">
				<h2>{t('solar_term')}</h2>
				<form onSubmit={handleSubmit}>
					<div className="input-wrapper">					
						<input
							type="number"
							id="searchInput"
							placeholder={t('solar_term_placeholder')}
							value={searchYear}
							onChange={(e) => setsearchYear(e.target.value)}
							className="number-input"
						/>
					</div>
					<div className='m-t-20 text-center'>
						<Link to="/">
							<button type="button" className='backButton'>{t('back_home')}</button>
						</Link>
						<button type="submit" className='cardButton'>{t('search')}</button>
					</div>
				</form>

				{searchResult && (
					<div className="table-div">
						<table className="result-table">
							<tbody>
								{Object.keys(searchResult).map(key => (
									<tr key={key}>
										<td>{t(key)}</td>
										<td>{searchResult[key]}</td>
									</tr>
								))}
								
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>

		
	);
};

export default SolarTerm;