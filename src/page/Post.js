import styled from "styled-components";
import HeaderIcon from "../assets/icon/list.svg";
import HeaderContainer from "../container/common/Header";
import TableContainer from "../container/post/Table";

const Wrapper = styled.div`
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
`;

function PostPage() {
	return (
		<Wrapper>
			<HeaderContainer title="컨텐츠 생성" icon={HeaderIcon} />
			<TableContainer />
		</Wrapper>
	);
}

export default PostPage;
