import React from 'react';

const ErrorState = ({ error, onRetry, title }) => {
	return (
		<div className="error-state">
			<div className="error-state-icon">
				<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
					<circle cx="12" cy="12" r="10"/>
					<line x1="15" y1="9" x2="9" y2="15"/>
					<line x1="9" y1="9" x2="15" y2="15"/>
				</svg>
			</div>
			<h3 className="error-state-title">{title || 'Something went wrong'}</h3>
			<p className="error-state-message">
				{error?.message || error?.toString() || 'An unexpected error occurred. Please try again.'}
			</p>
			{onRetry && (
				<button className="error-state-retry cardButton" onClick={onRetry}>
					Try Again
				</button>
			)}
		</div>
	);
};

export default ErrorState;
