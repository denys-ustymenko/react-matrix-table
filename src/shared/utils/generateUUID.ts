let fallbackId = 0;

export const generateUUID = (): string => {
	if (typeof crypto !== 'undefined' && crypto.randomUUID) {
		return crypto.randomUUID();
	}

	return `fallbackId-${++fallbackId}`;
};
