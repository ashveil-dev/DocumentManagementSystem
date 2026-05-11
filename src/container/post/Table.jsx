import { useCallback, useState } from "react";
import { useForm } from "rc-field-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setPosts } from "../../feature/List";
import { handleAddData } from "../../api";
import EditTableComponent from "../../component/edit/Table";
import ShowTableComponent from "../../component/show/Table";

function TableContainer() {
	// hooks
	const [form] = useForm();
	const dispatch = useDispatch();
	const navigate = useNavigate();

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
				const response = await handleAddData(options);

				dispatch(setPosts(response));
				navigate("/list");
			} catch (error) {
				console.log("Error : " + error);
			}
		},
		[dispatch, navigate]
	);

	if (isPreviewOpen)
		return (
			<ShowTableComponent
				mailType={mailType}
				ismailIUse={ismailIUse}
				mailTitle={mailTitle}
				mailContent={mailContent}
				reason={reason}
				changeStatus={hidePreview}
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
