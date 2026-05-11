import { configureStore } from "@reduxjs/toolkit";
import list from "../feature/List";
import edit from "../feature/Edit";

const store = configureStore({
	reducer: { list, edit },
});

export default store;
