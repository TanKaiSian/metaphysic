import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import QimenDestinyBox from "./QimenDestinyBox.jsx";
import { QimenChartUrl } from "../../shared/route.js";
import { useLocation } from "react-router-dom";
import { axiosGet, axiosPost } from "../../shared/axios.js";

const QimenHourBasic = ({ }) => {
	const {t} = useTranslation(['qimen']);
	const location = useLocation();
	const state = location.state;
	const data = state?state.data:null;
	const [general, setGeneral] = useState(null);
	const [qimenChart, setQimenChart] = useState(null);
	const [isLoading, setLoading] = useState(true);
	const auspiciousElement = [
		'jia', 'yi', 'bing', 'ding', 'wus', 
		'assistant_star', 'hero_star', 'ambassador_star', 'heart_star', 
		'rest_door', 'life_door', 'open_door', 'scenery_door',
		'chief_deity', 'moon_deity', 'harmony_deity', 'earth_deity', 'heaven_deity'
	];

    useEffect(() =>  {
		console.log(data);
		if (data == null) {
			axiosPost(QimenChartUrl, null, (onSuccess) => {
				if (onSuccess && onSuccess['data']) {
					setGeneral(onSuccess['data']);
					setQimenChart(onSuccess['data']['qimen']);
				} 	
				setLoading(false);
			},
			(onFail) => {
				console.log(onFail);
				setLoading(false);
			});
		} else {
			setGeneral(data);
			setQimenChart(data.qimen);
			setLoading(false);
		}
        
    }, []);

	if(isLoading) {
		return <div className="App">Loading...</div>;
	}

	// ['jia zi', 'yi chou', 'bing yin', 'ding mao', 'wus chen', 'ji si', 'geng wub', 'xin wei', 'ren shen', 'gui you'],
	// ['jia xu', 'yi hai', 'bing zi', 'ding chou', 'wus yin', 'ji mao', 'geng chen', 'xin si', 'ren wub', 'gui wei'],
	
    return (
		qimenChart && general && (
			<div className="container-fluid">
				<div className="bg-main qimen-top-bottom-bar">

					<div className="qimen-top-bottom-bar">
						<div className="qimen-top-bottom-side text-left">
							{t('xun_gua')}
							<span className="direction-font">{t('direction_se')}</span> 
							{
								general.qimen_sky_horse.includes('si') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{
								general.qimenEmptiness.includes('si') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
						</div>
						<div className="qimen-top-bottom-center text-center">
							{
								general.qimen_sky_horse.includes('wub') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{t('li_gua')}
							<span className="direction-font">{t('direction_s')}</span> 
							{
								general.qimenEmptiness.includes('wub') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
						</div>
						<div className="qimen-top-bottom-side text-right">
							{
								general.qimen_sky_horse.includes('wei') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{
								general.qimenEmptiness.includes('wei') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
							<span className="direction-font">{t('direction_sw')}</span> 
							{t('kun_gua')}
						</div>
					</div>
					<div className="qimen-container border-qm-box">
						<div className="qimen-side-bar">
							{
								general.qimen_sky_horse.includes('chen') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{
								general.qimenEmptiness.includes('chen') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}

						</div>
						{qimenChart.map((qimen, index) => (
							index >=0 && index < 3 && (
								<div className="qimen-box border">
									<QimenDestinyBox data={qimen} general={general} index={index}/>
								</div>
							)
						))}	
						<div className="qimen-side-bar">
						{
							general.qimen_sky_horse.includes('shen') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('sky_horse_short')}
								</span> 								
							</div> 
						}
						{
							general.qimenEmptiness.includes('shen') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('emptiness')}
								</span> 								
							</div> 
						}
							
						</div>				
					</div>

					<div className="qimen-container border-qm-box d-flex">
						
						<div className="qimen-side-bar core-text-center">
							{
								general.qimen_sky_horse.includes('mao') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{t('zhen_gua')}
							<span className="direction-font">{t('direction_e')}</span> 
							{
								general.qimenEmptiness.includes('mao') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
						</div>

						{qimenChart.map((qimen, index) => (
							index >=3 && index < 6 && (
								<div className="qimen-box border">
									<QimenDestinyBox data={qimen} general={general} index={index}/>
								</div>
							)
						))}		

						<div className="qimen-side-bar core-text-center">
							{
								general.qimen_sky_horse.includes('you') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							<span className="direction-font">{t('direction_w')}</span> 
							<span>{t('dui_gua')}</span>								
							{
								general.qimenEmptiness.includes('you') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
						</div>			
					</div>

					<div className="qimen-container border-qm-box-bottom d-flex">
						
						<div className="qimen-side-bar core-text-center">
						{
							general.qimen_sky_horse.includes('yin') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('sky_horse_short')}
								</span> 								
							</div> 
						}
						{
							general.qimenEmptiness.includes('yin') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('emptiness')}
								</span> 
							</div> 
						}
							
						</div>
						{qimenChart.map((qimen, index) => (
							index >=6 && index < 9 && (
								<div className="qimen-box border">
									<QimenDestinyBox data={qimen} general={general} index={index}/>
								</div>
							)
						))}		
						<div className="qimen-side-bar core-text-center">
						{
							general.qimen_sky_horse.includes('xu') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('sky_horse_short')}
								</span> 								
							</div> 
						}
						{
							general.qimenEmptiness.includes('xu') && <div className="sh-emptiness">
								<span className="sh-emptiness-circle">
									{t('emptiness')}
								</span> 								
							</div> 
						}
							
						</div>			
						
					</div>

					<div className="qimen-top-bottom-bar">

						<div className="qimen-top-bottom-side position-relative">
							<div className="text-left position-absolute">
								{t('gen_gua')}
								<span className="direction-font">{t('direction_ne')}</span> 
							</div>
							<div className="text-center">
								{
									general.qimen_sky_horse.includes('chou') && <div className="sh-emptiness">
										<span className="sh-emptiness-circle">
											{t('sky_horse_short')}
										</span> 								
									</div> 
								}
								{
									general.qimenEmptiness.includes('chou') && <div className="sh-emptiness">
										<span className="sh-emptiness-circle">
											{t('emptiness')}
										</span> 								
									</div> 
								}
							</div>
						</div>

						<div className="qimen-top-bottom-center text-center">
							<span className=" position-relative">

								<div className="position-absolute" style={{right:"101%"}}>
									{
										general.qimen_sky_horse.includes('zi') && <div className="sh-emptiness">
											<span className="sh-emptiness-circle">
												{t('sky_horse_short')}
											</span> 								
										</div> 
									}
								</div>

								{t('kan_gua')}
								<span className="direction-font">{t('direction_n')}</span> 

								<div className="position-absolute" style={{left:"101%", top:"0"}}>
									{
										general.qimenEmptiness.includes('zi') && <div className="sh-emptiness">
											<span className="sh-emptiness-circle">
												{t('emptiness')}
											</span> 								
										</div> 
									}
								</div>

							</span >
						</div>

						<div className="qimen-top-bottom-side text-right">
							{
								general.qimen_sky_horse.includes('hai') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('sky_horse_short')}
									</span> 								
								</div> 
							}
							{
								general.qimenEmptiness.includes('hai') && <div className="sh-emptiness">
									<span className="sh-emptiness-circle">
										{t('emptiness')}
									</span> 								
								</div> 
							}
							<span className="direction-font">{t('direction_nw')}</span> 
							{t('qian_gua')}
						</div>
					</div>
				</div>
			</div>
		)
    );
}

export default QimenHourBasic