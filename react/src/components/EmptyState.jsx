import React from 'react';

const EmptyState = ({ icon, title, description, action }) => {
	return (
		<div className="empty-state">
			{icon && (
				<div className="empty-state-icon">
					{icon === 'search' && (
						<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<circle cx="11" cy="11" r="8"/>
							<line x1="21" y1="21" x2="16.65" y2="16.65"/>
						</svg>
					)}
					{icon === 'data' && (
						<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
							<line x1="3" y1="9" x2="21" y2="9"/>
							<line x1="9" y1="21" x2="9" y2="9"/>
						</svg>
					)}
				</div>
			)}
			<h3 className="empty-state-title">{title || 'No data available'}</h3>
			{description && <p className="empty-state-description">{description}</p>}
			{action && (
				<button className="cardButton" onClick={action.onClick}>
					{action.label}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
