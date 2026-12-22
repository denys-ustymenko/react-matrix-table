import styles from '@/shared/ui/Card/Card.module.css';

import { cn } from '@/shared/utils/cn.ts';
import type { ComponentProps } from 'react';

const Card = ({ className, children, ...props }: ComponentProps<'div'>) => {
	return (
		<div className={cn(styles.card, className)} {...props}>
			{children}
		</div>
	);
};

export default Card;
