import React from 'react';
import {useTranslation} from "react-i18next";

const QimenDestinyBox = ({ data, general, index }) => {
	const {t} = useTranslation(['qimen']);
	const auspiciousElement = [
		'jia', 'yi', 'bing', 'ding', 'wus', 
		'assistant_star', 'hero_star', 'ambassador_star', 'heart_star', 
		'rest_door', 'life_door', 'open_door', 'scenery_door',
		'chief_deity', 'moon_deity', 'harmony_deity', 'earth_deity', 'heaven_deity'
	];
	const yangInternal = [0,3,6,7]	

	return (
		<div className="qimen-box-child" style={
				(general.isYangStructure && yangInternal.includes(index)) || (!general.isYangStructure && !yangInternal.includes(index)) || index == 4
				? {background: '#FFF'}:{background: 'rgb(231 224 224)'}}>
			<div className="qimen-box-inline">
				<div className="qimen-box-inline-element" style={{position:"relative"}}>
					<div className='qimen-core-text-center' style={auspiciousElement.includes(data.heaven)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
						{t(data.heaven)}
						<div className='qimen-heaven-hidden' style={{ bottom: data.heavenHidden && data.deity == 'chief_deity' && general && general['day'] && general['day']['stem'] == data.heaven && general && general['hour'] && general['hour']['stem'] == data.heaven? '-10px' : '' }} >
							{data.deity == 'chief_deity' && 
								<span style={{color: 'rgb(149 14 14)'}}>
									{t('jia')}
								</span> 
							}
							{
								data.heavenHidden && 
								<span style={auspiciousElement.includes(data.heavenHidden)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
									{t(data.heavenHidden)}
								</span>
							}
							{
								general && general['day'] && data.star && ((general['day']['stem'] != "jia" && general['day']['stem'] == data.heaven) || (general['day']['stem'] == "jia" && general['dayRef'] == data.heaven) || (general['day']['stem'] != "jia" && general['day']['stem'] == data.heavenHidden) || (general['day']['stem'] == "jia" && general['dayRef'] == data.heavenHidden)) && 
								<span className="day-circle">
									<span>{t('day_short')}</span> 
								</span>
							}
							{
								general && general['hour'] && data.star && ((general['hour']['stem'] != "jia" && general['hour']['stem'] == data.heaven) || (general['hour']['stem'] == "jia" && general['leadStem'] == data.heaven) || (general['hour']['stem'] != "jia" && general['hour']['stem'] == data.heavenHidden) || (general['hour']['stem'] == "jia" && general['leadStem'] == data.heavenHidden)) && 
								<span className='hour-circle'>
									<span>{t('hour_short')}</span>
								</span>
							}
						</div>
					</div>
				</div>
				<div className="qimen-box-inline-element">
					<div className='qimen-core-text-center' style={auspiciousElement.includes(data.star)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
						{t(data.star)}
					</div>
				</div>
				<div className="qimen-box-inline-element">
					<div className='qimen-core-text-center' style={auspiciousElement.includes(data.deity)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
						{t(data.deity)}
					</div>
				</div>
			</div>
			<div className="qimen-box-inline">
				{
					data.destiny && 
					data.destiny.map((destiny) => (
						<div className="qimen-box-inline-formation">
							<span className='qimen-core-text-center qimen-destiny-text' style={destiny == "destiny_destiny"? {background: 'rgb(149 14 14)', opacity: '75%', color: '#FFF'}:{}} dangerouslySetInnerHTML={{ __html: t(destiny) }}>
							</span>
						</div>								
					))
				}
				
			</div>
			<div className="qimen-box-inline">
				<div className="qimen-box-inline-element" style={{position:"relative"}}>
					<div className='qimen-core-text-center' style={auspiciousElement.includes(data.earth)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
						{t(data.earth)}
						{
							data.earthHidden && 
							<span className='qimen-earth-hidden' style={auspiciousElement.includes(data.earthHidden)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
								{t(data.earthHidden)}
							</span>
						}
					</div>
				</div>
				<div className="qimen-box-inline-element">
					<div className='qimen-core-text-center' style={auspiciousElement.includes(data.door)? {color: 'rgb(149 14 14)'}:{color: '#663399'}}>
						{t(data.door)}
					</div>
				</div>
				<div className="qimen-box-inline-element">
					<div className='qimen-core-text-center'style={{color: '#663399'}}>
						{t(data.num)}
					</div>
				</div>
				
				<div>

				</div>
			</div>
		</div>
  );
};

export default QimenDestinyBox;