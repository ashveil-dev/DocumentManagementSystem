import styled from "styled-components";
import HeaderIcon from "../assets/icon/list.svg";
import HeaderContainer from "../container/common/Header";
import TableContainer from "../container/edit/Table";

const Wrapper = styled.div`
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
`;

function EditPage() {
	return (
		<Wrapper>
			<HeaderContainer title="컨텐츠 수정" icon={HeaderIcon} />
			<TableContainer />
		</Wrapper>
	);
}

export default EditPage;
