import { Routes, Route } from "react-router-dom";
import ListPage from "./page/List";
import PostPage from "./page/Post";
import EditPage from "./page/Edit";
import ShowPage from "./page/Show";

function App() {
	return (
		<div>
			<Routes>
				<Route path="/" element={<ListPage />} />
				<Route path="/list" element={<ListPage />} />
				<Route path="/post" element={<PostPage />} />
				<Route path="/edit" element={<EditPage />} />
				<Route path="/show" element={<ShowPage />} />
			</Routes>
		</div>
	);
}

export default App;
