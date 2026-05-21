import React from "react";
import {useTranslation} from "react-i18next";
import { useLocation } from "react-router-dom";
import PentagramStatistic from './PentagramStatistic';

const BaziChart = ({ }) => {
    const location = useLocation();
  	const state = location.state;
	const data = state.data;
	const {t} = useTranslation(['bazi']);
	const includesBackground = window.matchMedia('print').matches;

	const testdata = { a: 0.4, b: 0.8, c: 0.6, d: 0.5, e: 0.9 };

	let pentagram = {}

	if (data && data.element) {
		let highest = 0;

		Object.keys(data.element).forEach(key => {
			if(data.element[key].point > highest) highest = data.element[key].point;
		});
		
		Object.keys(data.element).forEach(key => {
			pentagram[key] = data.element[key].point/ Math.ceil(highest);
		});
	}

    return (
		<div className="bazi-chart-container">
			{/* {t('bazi:ten_f')} */}

			<span className="pb-2">
				{data.name} {data.dob} {t(data.gender)}
			</span>

			<div className="container-fluid">

				{/* 1st section */}
				<section className="row">
					<div className="general-info col-lg-3 col-12 h-100">
						<div className="row bazi-general-info month-calendar-color text-center border border-dark2">
							<div className="col">
								{t('zodiac')}
							</div>
							<div className="col">
								{t(data.year.branch)}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('nobleman')}
							</div>
							<div className="col">
								{data.nobleman.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('intelligence_star')}
							</div>
							<div className="col">
								{data.intelligence_star.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('peach_blossom')}
							</div>
							<div className="col">
								{data.peach_blossom.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('sky_horse')}
							</div>
							<div className="col">
								{data.sky_horse.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('solitary')}
							</div>
							<div className="col">
								{data.solitary.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('loneliness')}
							</div>
							<div className="col">
								{data.loneliness.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
						<div className="row bazi-general-info text-center border border-dark2">
							<div className="col">
								{t('tai_yuan')}
							</div>
							<div className="col">
								{data.taiyuan.map((item) => (
									t(item) + " "
								))}
							</div>
						</div>
					</div>

					<div className="col-lg-1 col-0"></div>
					<div className="col-lg-8 col-12 mt-3 mt-lg-0">
						
						<div className="row">
							<div className="col-11">
								<div className="row border-x">
									<div className="col baziLabelClass month-calendar-color text-center border border-dark2">
										{t('hour_pillar')}
									</div>
									<div className="col baziLabelClass core-text-center month-calendar-color text-center border border-dark2" style={{backgroundColor: '#663399', color: '#FFF'}}>
										{t('day_pillar')}
									</div>
									<div className="col baziLabelClass month-calendar-color text-center border border-dark2">
										{t('month_pillar')}
									</div>
									<div className="col baziLabelClass month-calendar-color text-center border border-dark2">
										{t('year_pillar')}
									</div>
								</div>
							</div>
							<div className="col-1 border border-dark2 border-start-0">
								<div className="row h-100 baziLabelClass month-calendar-color">
									<div className="col">
										<div className="h-100">
											&nbsp;
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: t(data.ten_profile[data.hour.stem]) }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.hour.stem)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2" style={{backgroundColor: '#663399', color: '#FFF'}} >
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: t('day_master') }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.day.stem)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: t(data.ten_profile[data.month.stem]) }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.month.stem)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: t(data.ten_profile[data.year.stem]) }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.year.stem)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center px-0 h-100 baziLabelClass">
									<div className="col">
										<div>
											{t('heaven_stem')}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(data.hour.branch)? t('emptiness') : "" }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.hour.branch)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2" style={{backgroundColor: '#663399', color: '#FFF'}} >
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(data.day.branch)? t('emptiness') : "" }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.day.branch)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(data.month.branch)? t('emptiness') : "" }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.month.branch)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-text-center core-side-font px-0" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(data.year.branch)? t('emptiness') : "" }}>

											</div>		
											<div className="col-4 core-text-center core-font px-0">
												{t(data.year.branch)}
											</div>		
											<div className="col-4 text-center px-0">
												&nbsp;
											</div>									
										</div>
									</div>
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col">
										<div>
											{t('earth_branch')}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.hour.hidden[1]? t(data.hour.hidden[1]): ""}
											</div>		
											<div className="col-4 core-sub-main-font core-text-center px-0">
												{data.hour.hidden[0]? t(data.hour.hidden[0]): ""}
											</div>		
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.hour.hidden[2]? t(data.hour.hidden[2]): ""}
											</div>									
										</div>
										<div className="row">
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.hour.hidden[1]? t(data.ten_profile[data.hour.hidden[1]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.hour.hidden[0]? t(data.ten_profile[data.hour.hidden[0]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.hour.hidden[2]? t(data.ten_profile[data.hour.hidden[2]]) : "" }}>
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2" style={{backgroundColor: '#663399', color: '#FFF'}} >
										<div className="row">
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.day.hidden[1]? t(data.day.hidden[1]): ""}
											</div>		
											<div className="col-4 core-sub-main-font core-text-center px-0">
												{data.day.hidden[0]? t(data.day.hidden[0]): ""}
											</div>		
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.day.hidden[2]? t(data.day.hidden[2]): ""}
											</div>									
										</div>
										<div className="row">
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.day.hidden[1]? t(data.ten_profile[data.day.hidden[1]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.day.hidden[0]? t(data.ten_profile[data.day.hidden[0]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.day.hidden[2]? t(data.ten_profile[data.day.hidden[2]]) : "" }}>
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.month.hidden[1]? t(data.month.hidden[1]): ""}
											</div>		
											<div className="col-4 core-sub-main-font core-text-center px-0">
												{data.month.hidden[0]? t(data.month.hidden[0]): ""}
											</div>		
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.month.hidden[2]? t(data.month.hidden[2]): ""}
											</div>									
										</div>
										<div className="row">
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.month.hidden[1]? t(data.ten_profile[data.month.hidden[1]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.month.hidden[0]? t(data.ten_profile[data.month.hidden[0]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.month.hidden[2]? t(data.ten_profile[data.month.hidden[2]]) : "" }}>
											</div>									
										</div>
									</div>
									<div className="col border border-top-0 border-dark2">
										<div className="row">
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.year.hidden[1]? t(data.year.hidden[1]): ""}
											</div>		
											<div className="col-4 core-sub-main-font core-text-center px-0">
												{data.year.hidden[0]? t(data.year.hidden[0]): ""}
											</div>		
											<div className="col-4 core-sub-sub-font core-text-center px-0">
												{data.year.hidden[2]? t(data.year.hidden[2]): ""}
											</div>									
										</div>
										<div className="row">
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.year.hidden[1]? t(data.ten_profile[data.year.hidden[1]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.year.hidden[0]? t(data.ten_profile[data.year.hidden[0]]) : "" }}>
											</div>		
											<div className="col-4 core-hidden-font core-text-center px-0" dangerouslySetInnerHTML={{ __html: data.year.hidden[2]? t(data.ten_profile[data.year.hidden[2]]) : "" }}>
											</div>									
										</div>
									</div>
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col">
										<div>
											{t('hidden_stem')}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

				</section>

				{/* 2nd section */}
				<section className="mt-3 row">

					<div className="col-12">

						{/* luck age */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x">
									{Object.entries(data.luck).reverse().map(([key, value]) => (
										<div className="col border border-top-0 border-dark2 baziLuckLabelClass month-calendar-color core-text-center">
											{key} <br/> {value.current == true? t('current'):""}
										</div>
									))}
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 ">
									<div className="col baziLuckLabelClass">
										<div>
											{t('age')}
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* luck stem */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.luck).reverse().map(([key, value]) => (
										<div className="col border border-top-0 border-dark2">
											<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
												<div className="col-4 p-0 core-text-center luck-side-font" dangerouslySetInnerHTML={{ __html: t(data.ten_profile[value.stem])}}>

												</div>		
												<div className="col-4 p-0 core-text-center luck-core-font">
													{t(value.stem)}
												</div>		
												<div className="col-4 p-0 text-center">
													&nbsp;
												</div>									
											</div>
										</div>
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col baziLuckLabelClass">
										<div>
											{t('heaven_stem')}
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* luck branch */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.luck).reverse().map(([key, value]) => (
										<div className="col border border-top-0 border-dark2">
											<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
												<div className="col-4 p-0 core-text-center luck-side-font" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(value.branch)? t('emptiness') : "" }}>

												</div>		
												<div className="col-4 p-0 core-text-center luck-core-font">
													{t(value.branch)}
												</div>		
												<div className="col-4 p-0 text-center">
													&nbsp;
												</div>									
											</div>
										</div>
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col baziLuckLabelClass">
										<div>
											{t('earth_branch')}
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* luck hidden */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.luck).reverse().map(([key, value]) => (
										<div className="col border border-top-0 border-dark2">
											<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
												<div className="col-4 p-0 core-text-center luck-side-font">
													{value.hidden[1]? t(value.hidden[1]): ""}
												</div>		
												<div className="col-4 p-0 core-text-center luck-core-font">
													{value.hidden[0]? t(value.hidden[0]): ""}
												</div>		
												<div className="col-4 p-0 core-text-center luck-side-font">
													{value.hidden[2]? t(value.hidden[2]): ""}
												</div>									
											</div>
											<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
												<div className="col-4 p-0 core-text-center luck-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[1]? t(data.ten_profile[value.hidden[1]]) : ""}}>
												</div>		
												<div className="col-4 p-0 core-text-center luck-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[0]? t(data.ten_profile[value.hidden[0]]) : ""}}>
												</div>		
												<div className="col-4 p-0 core-text-center luck-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[2]? t(data.ten_profile[value.hidden[2]]) : ""}}>
												</div>									
											</div>
										</div>
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col baziLuckLabelClass">
										<div>
											{t('earth_branch')}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

			</div>

		   	<div className="container-fluid">
				
				{/* calendar part 1 */}
				<section className="mt-3 row">

					<div className="col-12">
						<div className="row">
							{/* month title */}
							<div className="col-10">
								<div className="row" style={{backgroundColor: '#663399', color: '#FFF'}}>							
									<div className="col-12 core-text-center baziLabelClass border-dark2">
										{t('monthly_calendar')}
									</div>
								</div>
							</div>
							{/* annual title */}
							<div className="col-2">
								<div className="row" style={{backgroundColor: '#663399', color: '#FFF'}}>							
									<div className="col-12 core-text-center baziLabelClass border-dark2">
										{t('annual_calendar')}
									</div>
								</div>
							</div>

						</div>
					</div>

					
					<div className="col-12">
						<div className="row">
							{/* month date */}
							<div className="col-10">
								<div className="row">
									<div className="col-11">
										<div className="row border-x">
											{Object.entries(data.calendar).reverse().map(([key, value], index) => (
												index > 5 && (
													<div className="col border border-top-0 border-dark2 baziLuckLabelClass month-calendar-color core-text-center">
														{key} <br/> {value.current == true? t('current'):""}
													</div>
												)
											))}
										</div>
									</div>							
									<div className="col-1 border border-dark2 border-top-0 border-start-0">
										<div className="row month-calendar-color core-text-center h-100 ">
											<div className="col baziLuckLabelClass">
												<div>
													&nbsp;
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							{/* annual year */}
							<div className="col-2">
								<div className="row month-calendar-color h-100">							
									<div className="col-12 core-text-center baziLabelClass border-dark2">
										{data.annual.year}
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="col-12">
						<div className="row">
							{/* month stem */}
							<div className="col-10">
								<div className="row">
									<div className="col-11">
										<div className="row border-x h-100">
											{Object.entries(data.calendar).reverse().map(([key, value], index) => (
												index > 5 && (
													<div className="col border border-top-0 border-dark2">
														<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
															<div className="col-4 p-0 core-text-center month-side-font" dangerouslySetInnerHTML={{ __html: t(data.month_ten_profile[value.stem])}}>

															</div>		
															<div className="col-4 p-0 core-text-center month-core-font">
																{t(value.stem)}
															</div>
															<div className="col-4 p-0 core-text-center month-core-font">
																&nbsp;
															</div>									
														</div>
													</div>
												)
											))}
											
										</div>
									</div>							
									<div className="col-1 border border-dark2 border-top-0 border-start-0">
										<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
											<div className="col p-0 month-label">
												<div>
													{t('heaven_stem')}
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							{/* annual stem */}
							<div className="col-2">
								<div className="row month-calendar-color border-dark2">
									<div className="col-4 core-text-center p-0">
										<div className="month-side-font " dangerouslySetInnerHTML={{ __html: t(data.ten_profile[data.annual.stem]) }}>

										</div>
									</div>		
									<div className="col-4 core-text-center p-0">
										<div className="month-core-font">
											{t(data.annual.stem)}
										</div>										
									</div>		
									<div className="col-4 text-center p-0">
										<div className="">
											&nbsp;
										</div>
									</div>	
								</div>
							</div>
						</div>
					</div>

					<div className="col-12">
						<div className="row">
							{/* month branch */}
							<div className="col-10">
								<div className="row">
									<div className="col-11">
										<div className="row border-x h-100">
											{Object.entries(data.calendar).reverse().map(([key, value], index) => (
												index > 5 && (
													<div className="col border border-top-0 border-dark2">
														<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
															<div className="col-4 p-0 core-text-center month-side-font" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(value.branch)? t('emptiness') : "" }}>

															</div>		
															<div className="col-4 p-0 core-text-center month-core-font">
																{t(value.branch)}
															</div>																		
															<div className="col-4 p-0 core-text-center month-side-font">
																{t(value.changsheng)}
															</div>									
														</div>
													</div>
												)
											))}
											
										</div>
									</div>							
									<div className="col-1 border border-dark2 border-top-0 border-start-0">
										<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
											<div className="col p-0 month-label">
												<div>
													{t('earth_branch')}
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							{/* annual branch */}
							<div className="col-2">
								<div className="row month-calendar-color border-dark2">
									<div className="col-4 core-text-center px-0" >
										<div className="month-side-font" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(data.annual.branch)? "" : "" }}>
											
										</div>
									</div>		
									<div className="col-4 core-text-center px-0">
										<div className="month-core-font">
											{t(data.annual.branch)}
										</div>										
									</div>		
									<div className="col-4 text-center px-0">
										<div className="">
											&nbsp;
										</div>
									</div>									
								</div>
							</div>
						</div>
					</div>

					<div className="col-12">
						<div className="row">
							{/* month hidden */}
							<div className="col-10">
								<div className="row">
									<div className="col-11">
										<div className="row border-x h-100">
											{Object.entries(data.calendar).reverse().map(([key, value], index) => (
												index > 5 && (
													<div className="col border border-top-0 border-dark2">
														<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
															<div className="col-4 p-0 core-text-center month-side-font">
																{value.hidden[1]? t(value.hidden[1]): ""}
															</div>		
															<div className="col-4 p-0 core-text-center month-core-font">
																{value.hidden[0]? t(value.hidden[0]): ""}
															</div>		
															<div className="col-4 p-0 core-text-center month-side-font">
																{value.hidden[2]? t(value.hidden[2]): ""}
															</div>									
														</div>
														<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
															<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[1]? t(data.month_ten_profile[value.hidden[1]]) : ""}}>
															</div>		
															<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[0]? t(data.month_ten_profile[value.hidden[0]]) : ""}}>
															</div>		
															<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[2]? t(data.month_ten_profile[value.hidden[2]]) : ""}}>
															</div>									
														</div>
													</div>
												)
											))}
											
										</div>
									</div>							
									<div className="col-1 border border-dark2 border-top-0 border-start-0">
										<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
											<div className="col p-0 month-label">
												<div>
													{t('earth_branch')}
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-2 month-calendar-color border-dark2">
								<div className="row">
									<div className="col-12">
										<div className="row">
											<div className="col-4 core-text-center px-0">
												<div className="month-side-font">
													{data.annual.hidden[1]? t(data.annual.hidden[1]): ""}
												</div>
											</div>
											<div className="col-4 core-text-center px-0">
												<div className="month-core-font">
													{data.annual.hidden[0]? t(data.annual.hidden[0]): ""}
												</div>
											</div>
											<div className="col-4 core-text-center px-0">
												<div className="month-side-font">
													{data.annual.hidden[2]? t(data.annual.hidden[2]): ""}
												</div>
											</div>
										</div>									
									</div>
									<div className="col-12">
										<div className="row">
											<div className="col-4 core-text-center px-0">
												<div className="month-hidden-font" dangerouslySetInnerHTML={{ __html: data.annual.hidden[1]? t(data.ten_profile[data.annual.hidden[1]]) : "" }}>

												</div>
											</div>		
											<div className="col-4 core-text-center px-0">
												<div className="month-hidden-font" dangerouslySetInnerHTML={{ __html: data.annual.hidden[0]? t(data.ten_profile[data.annual.hidden[0]]) : "" }}>
													
												</div>
											</div>		
											<div className="col-4 core-text-center px-0">
												<div className="month-hidden-font" dangerouslySetInnerHTML={{ __html: data.annual.hidden[2]? t(data.ten_profile[data.annual.hidden[2]]) : "" }}>
													
												</div>
											</div>
										</div>								
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* calendar part 2 */}
				<section className="mt-3 row">

					<div className="col-10">

						{/* month date */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x">
									{Object.entries(data.calendar).reverse().map(([key, value], index) => (
										index < 6 && (
											<div className="col border border-top-0 border-dark2 baziLuckLabelClass month-calendar-color core-text-center">
												{key} <br/> {value.current == true? t('current'):""}
											</div>
										)
									))}
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 ">
									<div className="col baziLuckLabelClass">
										<div>
											&nbsp;
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* month stem */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.calendar).reverse().map(([key, value], index) => (
										index < 6 && (
											<div className="col border border-top-0 border-dark2">
												<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
													<div className="col-4 p-0 core-text-center month-side-font" dangerouslySetInnerHTML={{ __html: t(data.month_ten_profile[value.stem])}}>

													</div>		
													<div className="col-4 p-0 core-text-center month-core-font">
														{t(value.stem)}
													</div>	
													<div className="col-4 p-0 core-text-center month-side-font">
														&nbsp;
													</div>									
												</div>
											</div>
										)
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col p-0 month-label">
										<div>
											{t('heaven_stem')}
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* month branch */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.calendar).reverse().map(([key, value], index) => (
										index < 6 && (
											<div className="col border border-top-0 border-dark2">
												<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
													<div className="col-4 p-0 core-text-center month-side-font" dangerouslySetInnerHTML={{ __html: data.emptiness.includes(value.branch)? t('emptiness') : "" }}>

													</div>		
													<div className="col-4 p-0 core-text-center month-core-font">
														{t(value.branch)}
													</div>		
													<div className="col-4 p-0 core-text-center month-side-font">
														{t(value.changsheng)}
													</div>									
												</div>
											</div>
										)
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col p-0 month-label">
										<div>
											{t('earth_branch')}
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* month hidden */}
						<div className="row">
							<div className="col-11">
								<div className="row border-x h-100">
									{Object.entries(data.calendar).reverse().map(([key, value], index) => (
										index < 6 && (
											<div className="col border border-top-0 border-dark2">
												<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
													<div className="col-4 p-0 core-text-center month-side-font">
														{value.hidden[1]? t(value.hidden[1]): ""}
													</div>		
													<div className="col-4 p-0 core-text-center month-core-font">
														{value.hidden[0]? t(value.hidden[0]): ""}
													</div>		
													<div className="col-4 p-0 core-text-center month-side-font">
														{value.hidden[2]? t(value.hidden[2]): ""}
													</div>									
												</div>
												<div className="row" style={value.current == true? {backgroundColor: '#663399', color: '#FFF'}:{backgroundColor: ''}}>
													<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[1]? t(data.month_ten_profile[value.hidden[1]]) : ""}}>
													</div>		
													<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[0]? t(data.month_ten_profile[value.hidden[0]]) : ""}}>
													</div>		
													<div className="col-4 p-0 core-text-center month-hidden-font" dangerouslySetInnerHTML={{ __html: value.hidden[2]? t(data.month_ten_profile[value.hidden[2]]) : ""}}>
													</div>									
												</div>
											</div>
										)
									))}
									
								</div>
							</div>							
							<div className="col-1 border border-dark2 border-top-0 border-start-0">
								<div className="row month-calendar-color core-text-center h-100 baziLabelClass">
									<div className="col p-0 month-label">
										<div>
											{t('earth_branch')}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

		   	</div>
		   
			<div className="my-3">
				<PentagramStatistic data={pentagram} display={data.element} />
			</div>

			<section className="container-fluid">
				<div className="row justify-content-center">
					<div className="col-lg-9 col-md-10 col-12">

						{/* <div className="table-div mb-2"> */}
						<table>
							<tbody>		
								<tr>
									<td className="bazi-table" colSpan="4">{t(data.self_strong)}</td>
								</tr>
								<tr>	
									<td className="bazi-table">
										{t('element')}
									</td>
									<td className="bazi-table">
										{t('relation')}
									</td>
									<td className="bazi-table">
										{t('point')}
									</td>
									<td className="bazi-table">
										{t('favourable_title')}
									</td>
								</tr>				
								{Object.entries(data.element).map(([key, value]) => (
									<tr>	
										<td className="bazi-table">{t(key)}</td>
										<td className="bazi-table">{t(value.relation)}</td>
										<td className="bazi-table">{value.point}</td>
										<td className="bazi-table">{value.favourable == true ? t('favourable') : t('unfavourable')}</td>
									</tr>
								))}
							</tbody>
						</table>
						<div className=" mb-2">
						</div>	
					</div>
				</div>
			</section>
		   
		   {/* <div className="m-t-10">
		   </div> */}

		</div>
		
    );
	
}

export default BaziChart