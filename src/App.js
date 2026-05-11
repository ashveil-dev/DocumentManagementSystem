import { Routes, Route } from "react-router-dom";
import ListPage from "./page/List";
import PostPage from "./page/Post";
import EditPage from "./page/Edit";
import ShowPage from "./page/Show";

function App() {
	return (
		<div>
			<Routes>
				<Route path="/DocumentManagementSystem" element={<ListPage />} />
				<Route path="/DocumentManagementSystem/list" element={<ListPage />} />
				<Route path="/DocumentManagementSystem/post" element={<PostPage />} />
				<Route path="/DocumentManagementSystem/edit" element={<EditPage />} />
				<Route path="/DocumentManagementSystem/show" element={<ShowPage />} />
			</Routes>
		</div>
	);
}

export default App;
