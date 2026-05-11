import SearchBarComponent from "../../component/list/SearchBar";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "rc-field-form";
import {
	setPosts,
	setMailType,
	setMailTitle,
	setIsMailIUse,
	setCurrentPage,
} from "../../feature/List";
import { fetchData } from "../../api";

function SearchBarContainer({ open, setOpen }) {
	// hook
	const [form] = useForm();
	const dispatch = useDispatch();
	const { postLimit } = useSelector((state) => state.list);

	// useCallback
	const onClose = useCallback(() => {
		setOpen(false);
	}, [setOpen]);

	const onSubmit = useCallback(
		async ({ mailType, mailTitle, ismailIUse }) => {
			const options = {
				mailType,
				mailTitle,
				ismailIUse,
				limit: postLimit,
				currentPage: 1,
			};

			const response = await fetchData(options);
			dispatch(setPosts(response.data.articles));

			dispatch(setMailType(mailType));
			dispatch(setMailTitle(mailTitle));
			dispatch(setIsMailIUse(ismailIUse));
			dispatch(setCurrentPage(1));
			onClose();
		},
		[dispatch, postLimit, onClose]
	);

	// useEffect
	useEffect(() => {
		if (open) {
			form.resetFields();
		}
	}, [open, form]);

	return (
		<SearchBarComponent form={form} onSubmit={onSubmit} onClose={onClose} />
	);
}

export default SearchBarContainer;
