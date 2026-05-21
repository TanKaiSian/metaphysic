import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { axiosGet, axiosPost } from "../../shared/axios.js";
import { verifyUrl } from "../../shared/route.js"

function Line(props) {
	var { array, moving } = props;
	if (parseInt(moving) != 0) moving = 6 - parseInt(moving);
	var lines = array.map((val, index) => {
		if(val === 1) {
			return (
				<div className="gua-line-wrapper">
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
				</div>
			);
		} else {
			return (
				<div className="gua-line-wrapper">
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line none" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
				</div>
			);
		}
	});

	return <div className='lineDiv'>{lines}</div>;
}

const MobileVerify = () => {
	
	const [searchValue, setSearchValue] = useState('');
	const [searchResult, setSearchResult] = useState(null);
	const {t} = useTranslation('common');

	const handleSubmit = (e) => {
		e.preventDefault();
		// handle search logic here
			
		if (searchValue != '') {
			axiosPost(verifyUrl, {"searchValue":searchValue}, (onSuccess) => {
				if (onSuccess && onSuccess['data'] && onSuccess['data'][0]) setSearchResult(onSuccess['data']);
			},
			(onFail) => {

				console.log("search fail");
				console.log(onFail);
			});
		
		}
		
	};

	return (
		<div className="col-md-8">
			<div className="mobile-verify-container">
				<h2>{t('number_divination')}</h2>
				<form onSubmit={handleSubmit}>
					<div className="input-wrapper">					
						<input
							type="number"
							id="searchInput"
							placeholder={t('number_divination_placeholder')}
							value={searchValue}
							onChange={(e) => setSearchValue(e.target.value)}
							className="number-input"
						/>
					</div>
					<div className='m-t-20 text-center'>
						<Link to="/yi_jing">
							<button type="button" className='backButton'>{t('back_home')}</button>
						</Link>
						<button type="submit" className='cardButton'>{t('search')}</button>
					</div>
				</form>

				{searchResult && searchResult[0] && (
					<div className="table-div">
						<table className="result-table">
							<thead>
								<tr>
									<th colSpan="4">{t('forecast_result')}</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td className='sideTd'>{t('host')}</td>
									<td>{t('main_gua')}</td>
									<td>{t('progress_gua')}</td>
									<td>{t('result_gua')}</td>
								</tr>
								<tr>
									<td className='sideTd'> {searchResult[0]["动爻"] == 0 || searchResult[0]["动爻"] > 3? t('bottom_gua') : t('top_gua')}</td>
									<td><Line array={searchResult[0]["主卦"][1].concat(searchResult[0]["主卦"][3])} moving={searchResult[0]["动爻"]} /></td>
									<td><Line array={searchResult[0]["互卦"][1].concat(searchResult[0]["互卦"][3])} moving={searchResult[0]["动爻"]} /></td>
									<td><Line array={searchResult[0]["之卦"][1].concat(searchResult[0]["之卦"][3])} moving={searchResult[0]["动爻"]} /></td>
								</tr>
								<tr>
									<td className='sideTd'>{t('top_gua')}</td>
									<td>{t(searchResult[0]["主卦"][0])}</td>
									<td>{t(searchResult[0]["互卦"][0])}</td>
									<td>{t(searchResult[0]["之卦"][0])}</td>
								</tr>
								<tr>
									<td className='sideTd'>{t('bottom_gua')}</td>
									<td>{t(searchResult[0]["主卦"][2])}</td>
									<td>{t(searchResult[0]["互卦"][2])}</td>
									<td>{t(searchResult[0]["之卦"][2])}</td>
								</tr>
								<tr>
									<td className='sideTd'>{t('moving_yao')}: {searchResult[0]["动爻"]}</td>
									<td>{t(searchResult[0]["主卦"][4])}</td>
									<td>{t(searchResult[0]["互卦"][4])}</td>
									<td>{t(searchResult[0]["之卦"][4])}</td>
								</tr>
								
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>

		
	);
};

export default MobileVerify;