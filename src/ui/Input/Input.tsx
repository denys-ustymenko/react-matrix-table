import { cn } from '@/utils/cn.ts';
import { type InputHTMLAttributes, useId } from 'react';
import styles from './Input.module.css';

type Props = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
	error?: string;
};

const Input = ({
	id,
	label,
	error,
	required,
	className = '',
	...props
}: Props) => {
	const generatedId = useId();
	const inputId = id ?? generatedId;

	return (
		<div className={styles.wrapper}>
			{label && (
				<label htmlFor={inputId} className={styles.label}>
					{label}
					{required && <span className={styles.required}>*</span>}
				</label>
			)}

			<input
				{...props}
				id={inputId}
				required={required}
				aria-invalid={!!error}
				aria-describedby={error ? `${inputId}-error` : undefined}
				className={cn(styles.input, className)}
			/>

			{error && (
				<span id={`${inputId}-error`} className={styles.error} role='alert'>
					{error}
				</span>
			)}
		</div>
	);
};

export default Input;
