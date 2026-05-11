import styled from "styled-components";

const Wrapper = styled.div`
	display: flex;
	flex: 1 1 auto;
	border: 1px solid #ccd0e7;
`;

const TitleWrapper = styled.div`
	min-width: 120px;
	display: flex;
	justify-content: center;
	align-items: center;
	border: 1px solid #ccd0e7;
	background: #7e8da7;

	color: #fff;
	font-family: Noto Sans KR;
	font-size: 12px;
	font-style: normal;
	font-weight: 500;
	line-height: 12px; /* 100% */

	padding: 10px 20px;
`;

const ContentWrapper = styled.div`
	display: flex;
	align-items: center;
	padding: 10px;
	flex: 1 1 auto;
`;

function TagComponent({ title, children }) {
	return (
		<Wrapper>
			<TitleWrapper>{title}</TitleWrapper>
			<ContentWrapper>{children}</ContentWrapper>
		</Wrapper>
	);
}

export default TagComponent;
