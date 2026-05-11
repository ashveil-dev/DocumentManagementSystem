import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setPosts } from "../../feature/List";
import { handleUpdateData } from "../../api";
import EditTableComponent from "../../component/edit/Table";
import ShowTableComponent from "../../component/show/Table";

import { useForm } from "rc-field-form";

function TableContainer() {
	// hooks
	const [form] = useForm();
	const dispatch = useDispatch();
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
	const [isPreviewOpen, setIsPreviewOpen] = useState(false);

	// useCallback
	const ismailIUseOnChange = useCallback((e) => {
		setIsMailIUse(e.target.value);
	}, []);

	const hidePreview = useCallback(() => {
		setIsPreviewOpen(false);
	}, []);

	const showPreview = useCallback(() => {
		setMailType(form.getFieldValue("mailType"));
		setIsMailIUse(form.getFieldValue("ismailIUse"));
		setMailTitle(form.getFieldValue("mailTitle"));
		setMailContent(form.getFieldValue("mailContent"));
		setReason(form.getFieldValue("reason"));
		setIsPreviewOpen(true);
	}, [form]);

	const onSubmit = useCallback(
		async (options) => {
			try {
				const response = await handleUpdateData({
					...options,
					mailUid,
				});

				dispatch(setPosts(response.data));
				navigate("/list");
			} catch (error) {
				console.log("Error : " + error);
			}
		},
		[dispatch, navigate, mailUid]
	);

	// useEffect
	useEffect(() => {
		if (posts.length === 0 || mailUid === undefined) return;

		const index = posts.findIndex((p) => p.mailUid === mailUid);
		const post = posts[index];

		form.setFieldValue("mailType", post.mailType);
		form.setFieldValue("ismailIUse", post.ismailIUse);
		form.setFieldValue("mailTitle", post.mailTitle);
		form.setFieldValue("mailContent", post.mailContent);
		form.setFieldValue("reason", post.reason);

		setMailType(post.mailType);
		setIsMailIUse(post.ismailIUse);
		setMailTitle(post.mailTitle);
		setMailContent(post.mailContent);
		setReason(post.setReason);
	}, [mailUid, posts, form]);

	if (isPreviewOpen)
		return (
			<ShowTableComponent
				mailType={mailType}
				ismailIUse={ismailIUse}
				mailTitle={mailTitle}
				mailContent={mailContent}
				reason={reason}
				buttonOnClick={hidePreview}
			/>
		);
	return (
		<EditTableComponent
			form={form}
			ismailIUse={ismailIUse}
			ismailIUseOnChange={ismailIUseOnChange}
			showPreview={showPreview}
			onSubmit={onSubmit}
		/>
	);
}

export default TableContainer;
