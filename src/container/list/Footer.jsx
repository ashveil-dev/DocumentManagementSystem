import { useCallback, useMemo, useRef } from "react";
import { useForm } from "rc-field-form";
import { useSelector, useDispatch } from "react-redux";
import ExcelJS from "exceljs";
import {
	setPosts,
	resetSelectedFromPosts,
	setCurrentPage,
	setTotalPost,
	setPostLimit,
} from "../../feature/List";
import FooterComponent from "../../component/list/Footer/Index";
import { fetchData } from "../../api";

function FooterContainer() {
	const [form] = useForm();
	const downloadRef = useRef(null);
	const dispatch = useDispatch();
	const {
		posts,
		mailType,
		mailTitle,
		ismailIUse,
		postLimit,
		lastPage,
		totalPost,
		currentPage,
	} = useSelector((state) => state.list);

	// useMemo
	const isPossibleToPagination = useMemo(() => {
		let firstPage = false;
		let previousPage = false;
		let nextPage = false;
		let _lastPage = false;
		if (currentPage !== 1) {
			firstPage = true;
			previousPage = true;
		}
		if (currentPage !== lastPage) {
			nextPage = true;
			_lastPage = true;
		}

		return {
			firstPage,
			previousPage,
			nextPage,
			lastPage: _lastPage,
		};
	}, [currentPage, lastPage]);

	// useCallback
	const downloadExcel = useCallback(async () => {
		const wb = new ExcelJS.Workbook();
		const ws = wb.addWorksheet("Sheet1", {
			properties: { defaultColWidth: 20 },
			pageSetup: {
				paperSize: 9,
				orientation: "landscape",
				horizontalCentered: true,
				verticalCentered: true,
			},
		});

		[
			"메일 타입",
			"메일 사용 여부",
			"메일 제목",
			"메일 컨텐츠",
			"이유",
		].forEach((text, id) => {
			ws.getRow(1).getCell(id + 1).fill = {
				type: "pattern",
				pattern: "solid",
				fgColor: { argb: "F08080" },
			};
			ws.getRow(1).getCell(id + 1).value = text;
		});

		let rowIndex = 2;
		const _posts = posts.filter((post) => post.selected);

		if (_posts.length === 0) {
			alert("아무것도 선택되지 않았습니다.");
			return;
		}

		_posts.map(
			(post) =>
				(ws.getRow(rowIndex++).values = [
					post.mailType,
					post.ismailIUse,
					post.mailTitle,
					post.mailContent,
					post.reason,
				])
		);

		let promise = [];
		Promise.all(promise).then(() => {
			wb.xlsx.writeBuffer().then((b) => {
				let a = new Blob([b]);
				let url = window.URL.createObjectURL(a);

				let elem = document.createElement("a");
				elem.href = url;
				elem.download = "excel.xlsx";
				elem.click();
				elem.remove();
			});
		});
	}, [posts]);

	const movePage = useCallback(
		(where) => () => {
			if (where === "first" && currentPage > 1) {
				form.setFieldValue("currentPageValue", 1);
				dispatch(resetSelectedFromPosts());
				dispatch(setCurrentPage(1));
			}
			if (where === "prev" && currentPage > 1) {
				form.setFieldValue("currentPageValue", currentPage - 1);
				dispatch(resetSelectedFromPosts());
				dispatch(setCurrentPage(currentPage - 1));
			}
			if (where === "next" && currentPage < lastPage) {
				form.setFieldValue("currentPageValue", currentPage + 1);
				dispatch(resetSelectedFromPosts());
				dispatch(setCurrentPage(currentPage + 1));
			}
			if (where === "last" && currentPage !== lastPage) {
				form.setFieldValue("currentPageValue", lastPage);
				dispatch(resetSelectedFromPosts());
				dispatch(setCurrentPage(lastPage));
			}
		},
		[dispatch, form, currentPage, lastPage]
	);

	const currentPageOnSubmit = useCallback(
		async ({ currentPageValue }) => {
			if (currentPageValue < 1 || currentPageValue > lastPage) {
				alert("잘못된 입력입니다.");
				form.setFieldValue("currentPageValue", currentPage);
				return;
			}

			const options = {
				mailType,
				mailTitle,
				ismailIUse,
				limit: postLimit,
				currentPage: currentPageValue,
			};

			try {
				const response = await fetchData(options);
				dispatch(setPosts(response.data.articles));
				dispatch(setCurrentPage(currentPageValue));
				dispatch(resetSelectedFromPosts());
				dispatch(setTotalPost(response.data.page.totalPost));
			} catch (error) {
				console.error("Error fetching data:", error);
			}
		},
		[
			dispatch,
			form,
			mailType,
			mailTitle,
			ismailIUse,
			postLimit,
			currentPage,
			lastPage,
		]
	);

	const postLimitOnChange = useCallback(
		(e) => {
			form.setFieldValue("currentPageValue", 1);
			dispatch(setCurrentPage(1));
			dispatch(resetSelectedFromPosts());
			dispatch(setPostLimit(e.target.value));
		},
		[dispatch, form]
	);

	return (
		<FooterComponent
			downloadExcel={downloadExcel}
			form={form}
			movePage={movePage}
			lastPage={lastPage}
			postLimit={postLimit}
			postLimitOnChange={postLimitOnChange}
			isPossibleToPagination={isPossibleToPagination}
			currentPageOnSubmit={currentPageOnSubmit}
			currentPage={currentPage}
			totalPost={totalPost}
		/>
	);
}

export default FooterContainer;
