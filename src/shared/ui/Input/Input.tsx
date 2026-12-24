import { type ComponentProps, useId } from 'react';

import styles from '@/shared/ui/Input/Input.module.css';
import { cn } from '@/shared/utils/cn.ts';

type Props = ComponentProps<'input'> & {
	label?: string;
	errorMessage?: string;
};

const Input = ({
	id,
	label,
	errorMessage,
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
				id={inputId}
				aria-describedby={errorMessage ? `${inputId}-error` : undefined}
				className={cn(styles.input, className)}
				{...props}
			/>

			{errorMessage && (
				<span id={`${inputId}-error`} className={styles.error} role='alert'>
					{errorMessage}
				</span>
			)}
		</div>
	);
};

export default Input;
