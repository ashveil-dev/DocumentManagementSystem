import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	posts: [],
	mailUid: "",
	mailType: "",
	mailTitle: "",
	ismailIUse: "",
	postLimit: 10,
	lastPage: undefined,
	totalPost: 0,
	currentPage: 1,
};

const listSlice = createSlice({
	name: "list",
	initialState,
	reducers: {
		setPosts: (state, action) => {
			state.posts = action.payload;
			state.totalPost = action.payload.length;
			state.lastPage = Math.ceil(action.payload.length / state.postLimit);
		},
		resetSelectedFromPosts: (state) => {
			state.posts = state.posts.map((post) => ({
				...post,
				selected: false,
			}));
		},
		setMailUid: (state, action) => {
			state.mailUid = action.payload;
		},
		setMailType: (state, action) => {
			state.mailType = action.payload;
		},
		setMailTitle: (state, action) => {
			state.mailTitle = action.payload;
		},
		setIsMailIUse: (state, action) => {
			state.ismailIUse = action.payload;
		},
		setPostLimit: (state, action) => {
			state.postLimit = action.payload;
			state.lastPage = Math.ceil(state.posts.length / action.payload);
		},
		setTotalPost: (state, action) => {
			state.totalPost = action.payload;
		},
		setCurrentPage: (state, action) => {
			state.currentPage = action.payload;
		},
	},
});

export const {
	setPosts,
	resetSelectedFromPosts,
	setMailUid,
	setMailType,
	setMailTitle,
	setIsMailIUse,
	setPostLimit,
	setTotalPost,
	setCurrentPage,
} = listSlice.actions;
export default listSlice.reducer;
