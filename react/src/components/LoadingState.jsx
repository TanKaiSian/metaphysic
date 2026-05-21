import React from 'react';

const LoadingState = ({ message }) => {
	return (
		<div className="loading-state">
			<div className="loading-spinner">
				<div className="spinner-ring"></div>
			</div>
			<p className="loading-message">{message || 'Loading...'}</p>
		</div>
	);
};

export default LoadingState;
