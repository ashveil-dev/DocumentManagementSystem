import MockApi from "../utils/mockApi";

export const mockApi = new MockApi();

export const fetchData = async (options) => {
	try {
		const response = await mockApi.get(options);
		return response;
	} catch (error) {
		console.error("Error fetching data:", error);
	}
};

export const handleDeleteData = async (mailUidList) => {
	try {
		const response = await mockApi.delete(mailUidList);
		return response.data;
	} catch (error) {
		console.error("Error fetching data:", error);
	}
};

export const handleAddData = async ({
	mailType,
	mailTitle,
	ismailIUse,
	mailContent,
	reason,
}) => {
	try {
		const response = await mockApi.post({
			mailType,
			mailTitle,
			ismailIUse,
			mailContent,
			reason,
		});
		return response.data;
	} catch (error) {
		console.error("Error fetching data:", error);
	}
};

export const handleUpdateData = async (options) => {
	try {
		const response = await mockApi.put(options);
		return response;
	} catch (error) {
		console.error("Error fetching data:", error);
	}
};
