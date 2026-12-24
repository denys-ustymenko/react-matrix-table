import styles from '@/features/matrix/components/InitializationForm/InitializationForm.module.css';
import { useInitializationForm } from '@/features/matrix/hooks/useInitializationForm.ts';
import { getDimensionOptions } from '@/features/matrix/utils/getDimensionRegisterOptions.ts';
import { getNearestCellsOptions } from '@/features/matrix/utils/getNearestCellsRegisterOptions.ts';
import Button from '@/shared/ui/Button/Button.tsx';
import Input from '@/shared/ui/Input/Input.tsx';

const InitializationForm = () => {
	// for babel-plugin-react-compiler + RHF
	'use no memo';

	const {
		register,
		handleSubmit,
		formState: { isValid, isDirty, isSubmitting },
		isNearestCellsDisabled,
		nearestCellsPlaceholder,
		revalidate,
		getErrorProps,
		handleReset,
		onSubmit,
	} = useInitializationForm();

	return (
		<form noValidate onSubmit={handleSubmit(onSubmit)} className={styles.form}>
			<Input
				autoFocus
				required
				type='number'
				label='Rows (R)'
				placeholder='1–100, integer'
				{...getErrorProps('rows')}
				{...register(
					'rows',
					getDimensionOptions('Rows', revalidate('columns', 'nearestCells'))
				)}
			/>
			<Input
				required
				type='number'
				label='Columns (C)'
				placeholder='1–100, integer'
				{...getErrorProps('columns')}
				{...register(
					'columns',
					getDimensionOptions('Columns', revalidate('rows', 'nearestCells'))
				)}
			/>
			<Input
				required
				type='number'
				disabled={isNearestCellsDisabled}
				label='Nearest Cells (X)'
				placeholder={nearestCellsPlaceholder}
				{...getErrorProps('nearestCells')}
				{...register('nearestCells', getNearestCellsOptions())}
			/>

			<div className={styles.actions}>
				<Button
					type='button'
					variant='outline'
					onClick={handleReset}
					disabled={!isDirty || isSubmitting}>
					Reset form
				</Button>
				<Button type='submit' disabled={!isValid || isSubmitting}>
					Create table
				</Button>
			</div>
		</form>
	);
};

export default InitializationForm;
