import { type ReactNode, useState } from 'react';

import {
	TableInitDispatchContext,
	TableInitStateContext,
} from '@/context/TableInitContext/context.ts';

export const TableInitContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [tableInit, setTableInit] = useState(false);

	return (
		<TableInitStateContext value={tableInit}>
			<TableInitDispatchContext value={setTableInit}>
				{children}
			</TableInitDispatchContext>
		</TableInitStateContext>
	);
};
