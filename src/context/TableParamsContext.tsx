import {
	createContext,
	type Dispatch,
	type ReactNode,
	type SetStateAction,
	useContext,
	useState,
} from 'react';

export interface TableParams {
	rows: number;
	columns: number;
	nearest_cells: number;
}
type TableParamsDispatch = Dispatch<SetStateAction<TableParams | null>>;

const TableParamsStateContext = createContext<TableParams | null | undefined>(
	undefined
);
const TableParamsDispatchContext = createContext<TableParamsDispatch | null>(
	null
);

export const useTableParams = () => {
	const context = useContext(TableParamsStateContext);
	if (context === undefined)
		throw new Error('useTableParams must be used within TableParamsProvider');
	return context;
};

export const useSetTableParams = () => {
	const dispatch = useContext(TableParamsDispatchContext);
	if (!dispatch)
		throw new Error(
			'useSetTableParams must be used within TableParamsProvider'
		);
	return dispatch;
};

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
