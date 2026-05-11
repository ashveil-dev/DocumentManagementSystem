import styled from "styled-components";
import { useState, useEffect, useCallback } from "react";
import { setPosts, setTotalPost } from "../feature/List";
import { useDispatch, useSelector } from "react-redux";
import HeaderIcon from "../assets/icon/list.svg";
import HeaderContainer from "../container/common/Header";
import StatusBarContainer from "../container/list/StatusBar";
import SearchBarContainer from "../container/list/SearchBar";
import TableContainer from "../container/list/Table";
import FooterContainer from "../container/list/Footer";

import { fetchData } from "../api";

export const Wrapper = styled.div`
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
`;

function ListPage() {
	const dispatch = useDispatch();
	const { mailType, mailTitle, mailIUse, postLimit, currentPage } =
		useSelector((state) => state.list);

	// useState
	const [IsSearchButtonClicked, setIsSearchButtonClicked] = useState(false);

	// useCallback
	const searchButtonOnClick = useCallback(() => {
		setIsSearchButtonClicked((s) => !s);
	}, []);

	// useEffect
	useEffect(() => {
		const searchOptions = {
			mailType,
			mailTitle,
			mailIUse,
			limit: postLimit,
			currentPage,
		};

		fetchData(searchOptions)
			.then((response) => {
				dispatch(setPosts(response.data.articles));
				dispatch(setTotalPost(response.data.page.totalPost));
			})
			.catch((error) => console.log(error));
	}, []);

	return (
		<Wrapper>
			<HeaderContainer title="컨텐츠 목록" icon={HeaderIcon} />
			<StatusBarContainer searchButtonOnClick={searchButtonOnClick} />
			{IsSearchButtonClicked ? (
				<SearchBarContainer
					open={IsSearchButtonClicked}
					setOpen={searchButtonOnClick}
				/>
			) : null}
			<TableContainer />
			<FooterContainer />
		</Wrapper>
	);
}

export default ListPage;
