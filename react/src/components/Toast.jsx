import React, { useState, useEffect, useCallback } from 'react';

let toastIdCounter = 0;

// Global toast state — simple pub/sub
let listeners = [];
let toasts = [];

function notifyListeners() {
	listeners.forEach(fn => fn([...toasts]));
}

export const toast = {
	success: ({ title, duration = 3000 }) => {
		const id = ++toastIdCounter;
		toasts = [...toasts, { id, type: 'success', title, duration }];
		notifyListeners();
		setTimeout(() => {
			toasts = toasts.filter(t => t.id !== id);
			notifyListeners();
		}, duration);
	},
	error: ({ title, duration = 5000 }) => {
		const id = ++toastIdCounter;
		toasts = [...toasts, { id, type: 'error', title, duration }];
		notifyListeners();
		setTimeout(() => {
			toasts = toasts.filter(t => t.id !== id);
			notifyListeners();
		}, duration);
	}
};

const ToastContainer = () => {
	const [items, setItems] = useState([]);

	useEffect(() => {
		listeners.push(setItems);
		return () => {
			listeners = listeners.filter(fn => fn !== setItems);
		};
	}, []);

	const dismiss = useCallback((id) => {
		toasts = toasts.filter(t => t.id !== id);
		notifyListeners();
	}, []);

	if (items.length === 0) return null;

	return (
		<div className="toast-container">
			{items.map(item => (
				<div
					key={item.id}
					className={`toast-item toast-item--${item.type}`}
					onClick={() => dismiss(item.id)}
				>
					<div className="toast-icon">
						{item.type === 'success' ? '✓' : '✕'}
					</div>
					<span className="toast-title">{item.title}</span>
				</div>
			))}
		</div>
	);
};

export default ToastContainer;
