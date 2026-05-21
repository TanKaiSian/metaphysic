import React from 'react';

const SubmitButton = ({ onClick, isLoading, disabled, children, type = 'submit', className = 'cardButton' }) => {
	return (
		<button
			type={type}
			className={`${className} submit-button ${isLoading ? 'submit-button--loading' : ''}`}
			onClick={onClick}
			disabled={disabled || isLoading}
		>
			{isLoading && (
				<span className="submit-button-spinner">
					<span className="spinner-ring-small"></span>
				</span>
			)}
			<span className={isLoading ? 'submit-button-text--hidden' : ''}>
				{children}
			</span>
		</button>
	);
};

export default SubmitButton;
