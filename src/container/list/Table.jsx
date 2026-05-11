import TableComponent from "../../component/list/Table";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "../../feature/List";
import { setMailUid } from "../../feature/Edit";
import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLongPress } from "use-long-press";

function TableContainer() {
	const navigate = useNavigate();
	const [showMessageBox, setShowMessageBox] = useState(false);
	const { posts, postLimit, currentPage } = useSelector(
		(state) => state.list
	);
	const dispatch = useDispatch();

	const postInPage = useMemo(() => {
		return posts.slice(
			(currentPage - 1) * postLimit,
			currentPage * postLimit
		);
	}, [posts, currentPage, postLimit]);

	const onLongPress = useLongPress((event, { context }) => {
		dispatch(setMailUid(context));
		setShowMessageBox(true);
	});

	const onClick = useCallback(
		(uid) => () => {
			dispatch(
				setPosts(
					posts.map((post) =>
						post.mailUid === uid
							? {
									...post,
									selected: !post.selected,
							  }
							: post
					)
				)
			);
		},
		[dispatch, posts]
	);

	const editOnClick = useCallback(() => {
		navigate("/edit");
	}, [navigate]);

	const showOnClick = useCallback(() => {
		navigate("/show");
	}, [navigate]);

	const closeOnClick = useCallback(() => {
		setShowMessageBox(false);
	}, [setShowMessageBox]);

	return (
		<TableComponent
			posts={postInPage}
			showMessageBox={showMessageBox}
			onClick={onClick}
			editOnClick={editOnClick}
			showOnClick={showOnClick}
			closeOnClick={closeOnClick}
			onLongPress={onLongPress}
		/>
	);
}

export default TableContainer;
