import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	mailUid: undefined,
};

const editSlice = createSlice({
	name: "edit",
	initialState,
	reducers: {
		setMailUid: (state, action) => {
			state.mailUid = action.payload;
		},
	},
});

export const { setMailUid } = editSlice.actions;
export default editSlice.reducer;
