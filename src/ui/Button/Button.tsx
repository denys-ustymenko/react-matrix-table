import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/utils/cn.ts';

import styles from './Button.module.css';

type ButtonVariant = 'default' | 'outline' | 'destructive';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	isActionIcon?: boolean;
};

const variantStyles: Record<ButtonVariant, string> = {
	default: styles.default,
	outline: styles.outline,
	destructive: styles.destructive,
};

const Button = ({
	variant = 'default',
	isActionIcon = false,
	className = '',
	children,
	...props
}: Props) => {
	return (
		<button
			className={cn(
				styles.button,
				isActionIcon && styles['action-icon'],
				variantStyles[variant],
				className
			)}
			{...props}>
			{children}
		</button>
	);
};

export default Button;
