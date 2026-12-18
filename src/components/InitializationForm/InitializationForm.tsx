import type { FormValues } from '@/components/InitializationForm/types.ts';
import {
	getDimensionOptions,
	getMaxNearestCells,
	getNearestCellsOptions,
	getNearestCellsPlaceholder,
} from '@/components/InitializationForm/utils.ts';
import {
	type TableParams,
	useSetTableParams,
} from '@/context/TableParamsContext.tsx';
import Button from '@/ui/Button/Button.tsx';
import Input from '@/ui/Input/Input.tsx';
import { type FieldPath, type SubmitHandler, useForm } from 'react-hook-form';

import styles from './InitializationForm.module.css';

const DEFAULT_VALUES: FormValues = {
	rows: null,
	columns: null,
	nearest_cells: null,
};

const InitializationForm = () => {
	// for babel-plugin-react-compiler + RHF
	'use no memo';

	const setTableParams = useSetTableParams();

	const {
		register,
		handleSubmit,
		formState: { isValid, isDirty, isSubmitting, errors },
		reset,
		watch,
		getValues,
		trigger,
	} = useForm<FormValues>({
		mode: 'onChange',
		defaultValues: DEFAULT_VALUES,
	});

	const [rows, columns] = watch(['rows', 'columns']);
	const isNearestCellsDisabled =
		!rows || !columns || !!errors.rows || !!errors.columns;
	const maxNearestCells = getMaxNearestCells(rows, columns);
	const nearestCellsPlaceholder = getNearestCellsPlaceholder(
		maxNearestCells,
		isNearestCellsDisabled
	);

	const revalidate =
		(...names: (keyof FormValues)[]) =>
		() => {
			const filled = names.filter((name) => {
				const value = getValues(name);
				return value != null && !Number.isNaN(value);
			});

			if (filled.length) void trigger(filled);
		};

	const getErrorProps = (name: FieldPath<FormValues>) => ({
		'aria-invalid': !!errors[name],
		errorMessage: errors[name]?.message,
	});

	const handleReset = () => {
		reset(DEFAULT_VALUES, {
			keepErrors: false,
			keepDirty: false,
			keepTouched: false,
		});
	};

	const onSubmit: SubmitHandler<FormValues> = (data) => {
		const { rows, columns, nearest_cells } = data;
		if (rows == null || columns == null || nearest_cells == null) return;

		const params: TableParams = {
			rows,
			columns,
			nearest_cells,
		};

		setTableParams(params);
		handleReset();
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
			<Input
				type='number'
				label='Rows (M)'
				placeholder='1–100, integer'
				{...getErrorProps('rows')}
				{...register(
					'rows',
					getDimensionOptions('Rows', revalidate('columns', 'nearest_cells'))
				)}
			/>
			<Input
				type='number'
				label='Columns (N)'
				placeholder='1–100, integer'
				{...getErrorProps('columns')}
				{...register(
					'columns',
					getDimensionOptions('Rows', revalidate('rows', 'nearest_cells'))
				)}
			/>
			<Input
				type='number'
				disabled={isNearestCellsDisabled}
				label='Nearest Cells (X)'
				placeholder={nearestCellsPlaceholder}
				{...getErrorProps('nearest_cells')}
				{...register('nearest_cells', getNearestCellsOptions())}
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
