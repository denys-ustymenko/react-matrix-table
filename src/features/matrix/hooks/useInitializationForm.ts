import {
	type FieldPath,
	type SubmitHandler,
	useForm,
	useWatch,
} from 'react-hook-form';

import { DEFAULT_FORM_VALUES } from '@/features/matrix/constants.ts';
import {
	useMatrixDispatch,
	useNearestHighlightDispatch,
} from '@/features/matrix/context/hooks.ts';
import type { FormValues } from '@/features/matrix/types.ts';
import { getNearestCellsPlaceholder } from '@/features/matrix/utils/getNearestCellsPlaceholder.ts';

export const useInitializationForm = () => {
	const dispatch = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();

	const {
		register,
		handleSubmit,
		formState: { errors, isValid, isDirty, isSubmitting },
		reset,
		control,
		getValues,
		trigger,
		setFocus,
	} = useForm<FormValues>({
		mode: 'onChange',
		defaultValues: DEFAULT_FORM_VALUES,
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
		reset(DEFAULT_FORM_VALUES, {
			keepErrors: false,
			keepDirty: false,
			keepTouched: false,
		});
		requestAnimationFrame(() => {
			setFocus('rows');
		});
	};

	const onSubmit: SubmitHandler<FormValues> = (data) => {
		const { rows, columns, nearestCells } = data;
		if (rows == null || columns == null || nearestCells == null) return;

		dispatch({ type: 'generate', payload: { rows, columns } });
		setNearestHighlight(nearestCells);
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
