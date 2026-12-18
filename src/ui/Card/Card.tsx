import type { ComponentProps } from 'react';

import { cn } from '@/utils/cn.ts';

import styles from './Card.module.css';

const Card = ({ className, children, ...props }: ComponentProps<'div'>) => {
	return (
		<div className={cn(styles.card, className)} {...props}>
			{children}
		</div>
	);
};

export default Card;
