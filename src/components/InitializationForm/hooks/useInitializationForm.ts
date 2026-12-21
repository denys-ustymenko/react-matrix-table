import {
	type FieldPath,
	type SubmitHandler,
	useForm,
	useWatch,
} from 'react-hook-form';

import type { FormValues } from '@/components/InitializationForm/types.ts';
import { getNearestCellsPlaceholder } from '@/components/InitializationForm/utils.ts';
import {
	useHighlightBucketsDispatch,
	useNearestHighlightDispatch,
} from '@/context/HighlightContext/hooks.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import { useTableInitDispatch } from '@/context/TableInitContext/hooks.ts';

const DEFAULT_VALUES: FormValues = {
	rows: null,
	columns: null,
	nearestCells: null,
};

export const useInitializationForm = () => {
	const { generateMatrix } = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();
	const { fillBuckets } = useHighlightBucketsDispatch();
	const setTableInit = useTableInitDispatch();

	const {
		register,
		handleSubmit,
		formState: { errors, isValid, isDirty, isSubmitting },
		reset,
		control,
		getValues,
		trigger,
	} = useForm<FormValues>({
		mode: 'onChange',
		defaultValues: DEFAULT_VALUES,
	});

	const [rows, columns] = useWatch({
		control,
		name: ['rows', 'columns'],
	});

	const isNearestCellsDisabled =
		!rows || !columns || !!errors.rows || !!errors.columns;

	const nearestCellsPlaceholder = getNearestCellsPlaceholder(
		isNearestCellsDisabled,
		rows,
		columns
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
		const { rows, columns, nearestCells } = data;
		if (rows == null || columns == null || nearestCells == null) return;

		const matrix = generateMatrix(rows, columns);
		setNearestHighlight(nearestCells);
		fillBuckets(matrix);
		setTableInit(true);
		handleReset();
	};

	return {
		register,
		handleSubmit,
		formState: { isValid, isDirty, isSubmitting },
		isNearestCellsDisabled,
		nearestCellsPlaceholder,
		revalidate,
		getErrorProps,
		handleReset,
		onSubmit,
	};
};
