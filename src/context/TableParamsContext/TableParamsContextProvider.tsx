import { type ReactNode, useState } from 'react';

import {
	TableParamsDispatchContext,
	TableParamsStateContext,
} from '@/context/TableParamsContext/context.ts';
import type { TableParams } from '@/context/TableParamsContext/types.ts';

export const TableParamsContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [tableParams, setTableParams] = useState<TableParams | null>(null);

	return (
		<TableParamsStateContext value={tableParams}>
			<TableParamsDispatchContext value={setTableParams}>
				{children}
			</TableParamsDispatchContext>
		</TableParamsStateContext>
	);
};
