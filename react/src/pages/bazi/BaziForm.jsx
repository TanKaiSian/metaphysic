import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { axiosPost } from "../../shared/axios.js";
import { baziChartUrl } from "../../shared/route.js"
import SubmitButton from "../../components/SubmitButton";
import { toast } from "../../components/Toast";
import moment from 'moment';

const BaziForm = () => {

	const days28 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28"];
	const days29 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29"];
	const days30 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"];
	const days31 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31"];
	const month31 = ["01", "03", "05", "07", "08", "10", "12"]
	const month30 = ["04", "06", "09", "11"]
	const hours = Array.from({length: 25}, (_, i) => i.toString().padStart(2, '0'));
	const minutes = Array.from({length: 60}, (_, i) => i.toString().padStart(2, '0'));
	const now = moment();
	const timezoneList = ["-12","-11","-10","-9","-8","-7","-6","-5","-4","-3","-2","-1","0","1","2","3","4","5","6","7","8","9","10","11","12","13","14"]
	
	const [name, setName] = useState('');
	const [year, setYear] = useState(now.year());
	const [month, setMonth] = useState(now.format('MM'));
	const [day, setDay] = useState(now.format('DD'));
	const [hour, setHour] = useState(now.format('HH'));
	const [min, setMin] = useState(now.format('mm'));
	const [gender, setGender] = useState('M');
	const [searchResult, setSearchResult] = useState(null);
	const [dayList, setDayList] = useState(days31);
	const [isFollowCountry, setIsFollowCountry] = useState(true);
	const [isDoubleZi, setisDoubleZi] = useState(false);
	const [timezone, setTimezone] = useState("8");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {t} = useTranslation(['bazi']);
	const navigate = useNavigate();

	const monthList = {
		"jan": "01", 
		"feb": "02", 
		"mar": "03", 
		"apr": "04", 
		"may": "05", 
		"jun": "06", 
		"jul": "07", 
		"aug": "08", 
		"sep": "09", 
		"oct": "10", 
		"nov": "11", 
		"dec": "12"
	}

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isSubmitting) return;

		let obj = {
			"name":name,
			"year":year,
			"month":month,
			"day":day,
			"hour":hour+":"+min,
			"gender":gender,
			"doubleZi":isDoubleZi,
			"followCountry":isFollowCountry,
			"timezone":timezone,
		}

		setIsSubmitting(true);
		axiosPost(baziChartUrl, obj, (onSuccess) => {
			
			let data = onSuccess['data'];
			console.log(data);
			setIsSubmitting(false);
			navigate('/bazi/chart',{state: {data}});
		},
		(onFail) => {
			console.error('Failed to plot bazi:', onFail);
			toast.error({ title: t('bazi_plot_error') || 'Failed to generate chart. Please try again.' });
			setIsSubmitting(false);
		});
		
	};

	const handleYear = (event) => {
		if (event.target.value.length <= 4) {
			setYear(event.target.value);
			let str = event.target.value + "";
			if (str.length == 4) {
				if (!month31.includes(month) && !month30.includes(month)) {
					// handle feb
					if (parseInt(event.target.value)%4 == 0) setDayList(days29);
					else setDayList(days28);
				}
			}
		}
		
	};	

	const handleMonth = (event) => {
		setMonth(event.target.value);
		if (month31.includes(event.target.value)) setDayList(days31);
		else if (month30.includes(event.target.value)) setDayList(days30);
		else {
			// handle feb
			if (parseInt(year)%4 == 0) setDayList(days29);
			else setDayList(days28);
		}

	};

	const handleDay = (event) => {
		setDay(event.target.value);
	};

	const handleGenderChange = (event) => {
		setGender(event.target.value);
	};

	const handleFollowCountryChange = (event) => {
		setIsFollowCountry(event.target.checked);
	};

	const handleDoubleZiChange = (event) => {
		setisDoubleZi(event.target.checked);
	};

	return (
		<div className="col-md-8">
			<div className="mobile-verify-container">
				<h2>{t('bazi_plotter')}</h2>
				<form onSubmit={handleSubmit} style={{ display: "inline-block" }}>
					<div className="input-wrapper">		
						<label className="labelClass w-100">
							{t('bazi_info_name')}
						</label>			
						<input
							type="text"
							id="name"
							value={name}
							onChange={(e) => setName(e.target.value)}
							className='w-100'
						/>
					</div>
					<div className="input-wrapper">		
						<label className="labelClass w-100">
							{t('year_of_birth')}
						</label>			
						<input
							type="number"
							id="year"
							value={year}
							onChange={handleYear}
							className='w-100 number-input'
						/>
					</div>
					<div className="input-wrapper-bg-1 input-wrapper-border-1 p-3">
						<div className="row">
							<label className='labelClass m-0 col-6'>
								{t('month_of_birth')}:
								<select className='form-control mt-2 cursor-pointer' value={month} onChange={handleMonth}>
									{Object.keys(monthList).map((key) => (
									<option value={monthList[key]} key={key}>
										{t(key)}
									</option>
									))}
								</select>
							</label>
							<label className='labelClass m-0 col-6'>
								{t('day_of_birth')}:
								<select className='form-control mt-2 cursor-pointer' value={day} onChange={handleDay}>
									{Object.values(dayList).map((value) => (
										<option value={value}>
											{value}
										</option>
									))}
								</select>
							</label>
						</div>
					</div>

					<div className="input-wrapper-bg-1 input-wrapper-border-1 p-3">
						<div className="row">
							<label className='labelClass m-0 col-6'>
								{t('hour_of_birth')}:
								<select className='form-control cursor-pointer mt-2' value={hour} onChange={(e) => setHour(e.target.value)}>
									{Object.values(hours).map((value) => (
									<option value={value} key={value}>
										{value}
									</option>
									))}
								</select>
							</label>
							
							<label className='labelClass m-0 col-6'>
								{t('min_of_birth')}:
								<select className='form-control cursor-pointer mt-2' value={min} onChange={(e) => setMin(e.target.value)}>
									{Object.values(minutes).map((value) => (
										<option value={value}>
											{value}
										</option>
									))}
								</select>
							</label>
						</div>
					</div>

					<div className="input-wrapper-bg-1 input-wrapper-border-1 p-3">
						<label className='labelClass ms-0'>{t('gender')}:</label>
						<div className='row'>
							<div className="col-6">
								<input
									id='checkbox_gender_male'
									className='w-auto mb-0 cursor-pointer'
									type="radio"
									value="M"
									checked={gender === "M"}
									onChange={handleGenderChange}
								/>
								<label htmlFor='checkbox_gender_male' className='labelClass ps-1 mb-0 cursor-pointer'>
									{t('male')}
								</label>
							</div>

							<div className="col-6">
								<input
									id='checkbox_gender_female'
									className='w-auto cursor-pointer mb-0'
									type="radio"
									value="F"
									checked={gender === "F"}
									onChange={handleGenderChange}
								/>
								<label htmlFor='checkbox_gender_female' className='labelClass ps-1 mb-0 cursor-pointer'>
									{t('female')}
								</label>
							</div>
						</div>
					</div>
					<div className="input-wrapper-bg-1 input-wrapper-border-1 p-3">
						<label className='labelClass ms-0'>
							{t('timezone')}: 
						</label>

						<div className='row align-items-center mt-2'>
							<label className='labelClass col-2 m-0'>
								GMT
							</label>
							<div className='col-10'>
								<select className='form-control cursor-pointer' value={timezone} onChange={(e) => setTimezone(e.target.value)}>
									{Object.values(timezoneList).map((value) => (
									<option value={value} key={value}>
										{value}
									</option>
									))}
								</select>
							</div>
						</div>
					</div>
					<div className="input-wrapper-bg-1 input-wrapper-border-1 ps-3">

						<div className='row py-3'>
							<div className="col-12 d-flex">
								<input 
									id='checkbox_follow_rule1' 
									className='cursor-pointer w-auto m-0' 
									type="checkbox"
									checked={isFollowCountry} 
									onChange={handleFollowCountryChange} 
								/>
								<label htmlFor='checkbox_follow_rule1' className='labelClass d-flex m-0 ps-2 align-self-center cursor-pointer'>
									{t('follow_country_time')}
								</label>
								<span className='ps-2'>
									<InfoBubble message={t('follow_country_info')} />
								</span>
							</div>
						</div>

						<div className='row pb-3'>
							<div className="col-12 d-flex">
								<input 
									id='checkbox_follow_rule2'
									className='cursor-pointer w-auto m-0'
									type="checkbox" 
									checked={isDoubleZi} 
									onChange={handleDoubleZiChange} 
								/>
								<label htmlFor='checkbox_follow_rule2' className='labelClass m-0 ps-2 align-self-center cursor-pointer'>
									{t('apply_double_zi')}
								</label>
								<span className='ps-2'>
									<InfoBubble message={t('double_zi_info')} />
								</span>
							</div>
						</div>
					</div>

					{/* <div className="input-wrapper">
						<div className='row'>
						</div>
					</div> */}
					<div className='m-t-20 text-center'>
						<Link to="/bazi">
							<button type="button" className='backButton'>{t('back')}</button>
						</Link>
						<SubmitButton isLoading={isSubmitting} disabled={isSubmitting}>
							{t('plot')}
						</SubmitButton>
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

function InfoBubble(props) {
  return (
	<small className='small text-info cursor-pointer' title={props.message}>
		<i class="fa-solid fa-circle-exclamation"></i>
	</small>
    // <div className="info-bubble">
    //   <span className="info-icon">!</span>
    //   {/* <span className="info-message">{props.message}</span> */}
    // </div>
  );
}

export default BaziForm;