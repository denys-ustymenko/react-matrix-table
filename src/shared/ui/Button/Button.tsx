import styles from '@/shared/ui/Button/Button.module.css';

import { cn } from '@/shared/utils/cn.ts';
import type { ButtonHTMLAttributes } from 'react';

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
