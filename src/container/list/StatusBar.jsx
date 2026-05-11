import { useCallback } from "react";
import { handleDeleteData } from "../../api";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../../feature/List";
import StatusBarComponent from "../../component/list/StatusBar";

function StatusBarContainer({ searchButtonOnClick }) {
	const dispatch = useDispatch();
	const { posts, postLimit, mailType } = useSelector((state) => state.list);

	const deleteButtonOnClick = useCallback(async () => {
		const mailUidList = posts
			.filter((post) => post.selected)
			.map((post) => post.mailUid);

		if (mailUidList.length === 0) return false;

		try {
			const response = await handleDeleteData({
				mailUidList: mailUidList,
			});
			dispatch(setPosts(response));
		} catch (error) {
			console.log(error);
		}
	}, [posts, dispatch]);

	return (
		<StatusBarComponent
			listNum={postLimit}
			mailType={mailType || "ALL"}
			searchButtonOnClick={searchButtonOnClick}
			deleteButtonOnClick={deleteButtonOnClick}
		/>
	);
}

export default StatusBarContainer;
