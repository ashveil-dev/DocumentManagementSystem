import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ShowTableComponent from "../../component/show/Table";

function TableContainer() {
	const navigate = useNavigate();

	const { posts, mailUid } = useSelector((state) => ({
		posts: state.list.posts,
		mailUid: state.edit.mailUid,
	}));

	// useState
	const [mailType, setMailType] = useState("");
	const [ismailIUse, setIsMailIUse] = useState("");
	const [mailTitle, setMailTitle] = useState("");
	const [mailContent, setMailContent] = useState("");
	const [reason, setReason] = useState("");

	// useCallback
	const movePreviousPage = useCallback(() => {
		navigate(-1);
	}, [navigate]);

	// useEffect
	useEffect(() => {
		if (posts.length === 0 || mailUid === undefined) return;

		const index = posts.findIndex((p) => p.mailUid === mailUid);
		const post = posts[index];

		setMailType(post.mailType);
		setMailTitle(post.mailTitle);
		setIsMailIUse(post.ismailIUse);
		setMailContent(post.mailContent);
		setReason(post.reason);
	}, [mailUid, posts]);

	return (
		<ShowTableComponent
			mailType={mailType}
			ismailIUse={ismailIUse}
			mailTitle={mailTitle}
			mailContent={mailContent}
			reason={reason}
			buttonOnClick={movePreviousPage}
		/>
	);
}

export default TableContainer;
