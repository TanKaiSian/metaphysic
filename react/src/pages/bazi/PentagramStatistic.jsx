import React from 'react';
import {useTranslation} from "react-i18next";

const BackgroundPentagram = ({ data, radius, centerX, centerY, measureLabel }) => {

	const {t} = useTranslation(['bazi']);
	const rulerValues = [0, 0.2, 0.4, 0.6, 0.8, 1];

	const rulerLines = rulerValues.map((value, index) => {
		const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
		const x = Math.cos(angle) * radius + centerX;
		const y = Math.sin(angle) * radius + centerY;

		return (
		<line
			key={index}
			x1={centerX}
			y1={centerY}
			x2={x}
			y2={y}
			stroke="#ccc"
			strokeWidth="1"
		/>
		);
	});

	const rulerLabels = rulerValues.map((value, index) => {
		const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
		const x = Math.cos(angle) * (radius + 20) + centerX;
		const y = Math.sin(angle) * (radius + 20) + centerY;

		return (
		<text
			x={x}
			y={y}
			textAnchor="middle"
			fontSize="0.55rem"
			fill="#000"
		>
			{measureLabel}
		</text>
		);
	});

	const generatePoints = () => {
		const angleStep = (Math.PI * 2) / 5;
		let points = '';

		for (let i = 0; i < 5; i++) {
		const angle = i * angleStep - Math.PI / 2;
		const x = Math.cos(angle) * radius + centerX;
		const y = Math.sin(angle) * radius + centerY;
		points += `${x},${y} `;
		}

		return points.trim();
	};

	const points = generatePoints();
	let labels = [];
	if (data) labels = Object.keys(data);
	let elementLabels = null

	if (data) {
		elementLabels = Object.entries(data).map(([key, value], index) => {

			const angle = index * ((Math.PI * 2) / 5) - Math.PI / 2;
			let x = Math.cos(angle) * (radius + 20) + centerX;
			let y = Math.sin(angle) * (radius + 20) + centerY;
			switch (index) {
				case 0:
					x = 150;
					y = 40;
					break;
				case 1:
					x = 265;
					y = 95;
					break;
				case 2:
					x = 225;
					y = 250;
					break;
				case 3:
					x = 75;
					y = 250;
					break;
				case 4:
					x = 35;
					y = 95;
					break;
			
				default:
					break;
			}
			return (	
			<text key={index} x={x} y={y} textAnchor="middle" fontSize="12px" fill={value.favourable ? '#FF0000' : '#000'}>
				{t(key)} ({value.point})
			</text>
			);
		});
	} 

	
				

	return (
		<>
		<polygon points={points} fill="#f1f1f1" stroke="#000" />
			{rulerLines}
			{rulerLabels}
			{elementLabels}
		</>
	);
};

const DynamicPentagram = ({ data, radius, centerX, centerY }) => {
  const generatePoints = () => {
    const angleStep = (Math.PI * 2) / 5;
    let points = '';

    for (let i = 0; i < 5; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const key = Object.keys(data)[i];
      const value = data[key];
      const x = Math.cos(angle) * (radius * value) + centerX;
      const y = Math.sin(angle) * (radius * value) + centerY;
      points += `${x},${y} `;
    }

    return points.trim();
  };

  const points = generatePoints();

  return <polygon points={points} fill="rgba(102, 51, 153, 0.5)" />;
};

const PentagramStatistic = ({ data, display }) => {
  const radius = 100;
  const centerX = 150;
  const centerY = 150;

  return (
    <svg width="300px" height="300px">
      <BackgroundPentagram data={display} radius={radius} centerX={centerX} centerY={centerY} />
	  <BackgroundPentagram radius={radius*0.8} centerX={centerX} centerY={centerY} measureLabel={""}/>
	  <BackgroundPentagram radius={radius*0.6} centerX={centerX} centerY={centerY} measureLabel={"80"}/>
	  <BackgroundPentagram radius={radius*0.4} centerX={centerX} centerY={centerY} measureLabel={"60"}/>
	  <BackgroundPentagram radius={radius*0.2} centerX={centerX} centerY={centerY} measureLabel={"40"}/>
	  <BackgroundPentagram radius={radius*0} centerX={centerX} centerY={centerY} measureLabel={"20"}/>
      <DynamicPentagram data={data} radius={radius} centerX={centerX} centerY={centerY} />
    </svg>
  );
};

export default PentagramStatistic;