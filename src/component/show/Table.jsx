import styled from "styled-components";
import TagComponent from "../../component/post/Tag";
import "react-quill/dist/quill.snow.css";
import Dompurify from "dompurify";
const Wrapper = styled.div`
	width: 100%;
	flex: 1 1 auto;
	padding: 12px 10px;
`;

const Wrap = styled.div`
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	& > div {
		display: flex;
		flex-wrap: wrap;
	}
`;

const StyledDiv = styled.div`
	width: 100%;
	white-space: break-spaces;
`;

const MailIUseWrapper = styled.div`
	color: #191919;

	color: color(display-p3 0.098 0.098 0.098);

	font-family: Noto Sans KR;
	font-size: 12px;
	font-style: normal;
	font-weight: 400;
	line-height: 12px;

	margin-left: 10px;
	& > label {
		cursor: pointer;
		span {
			position: relative;
			top: -1px;
		}
		margin-right: 10px;
	}

	& input {
		margin-right: 5px;
	}
`;

const MailContentWrapper = styled.div`
	flex: 1 1 auto;
	& > div {
		height: 100%;
	}

	.quill {
		width: 100%;
		height: 100%;
		overflow-y: scroll;
	}
`;

const ButtonWrapper = styled.div`
	display: flex;
	justify-content: center;
	margin-top: 10px;
	margin-bottom: 20px;
`;

const StyledButton = styled.button`
	width: 130px;
	height: 34px;
	background: #191919;
	cursor: pointer;
	border-radius: 5px;

	color: #fff;

	text-align: center;
	font-family: Noto Sans KR;
	font-size: 12px;
	font-style: normal;
	font-weight: 500;
	line-height: 12px;
`;

function TableComponent({
	mailType,
	ismailIUse,
	mailTitle,
	mailContent,
	reason,
	buttonOnClick,
}) {
	return (
		<Wrapper>
			<Wrap>
				<div>
					<TagComponent title="메일 유형">
						<StyledDiv>{mailType}</StyledDiv>
					</TagComponent>
					<TagComponent title="메일 사용여부">
						<MailIUseWrapper>
							<StyledDiv>
								{ismailIUse === "Y" ? "사용" : "미사용"}
							</StyledDiv>
						</MailIUseWrapper>
					</TagComponent>
				</div>
				<div>
					<TagComponent title="메일 발송제목">
						<StyledDiv>{mailTitle}</StyledDiv>
					</TagComponent>
				</div>
				<MailContentWrapper>
					<TagComponent title="메일 내용">
						<StyledDiv
							dangerouslySetInnerHTML={{
								__html: Dompurify.sanitize(mailContent),
							}}
						></StyledDiv>
					</TagComponent>
				</MailContentWrapper>
				<div>
					<TagComponent title="변경사유">
						<StyledDiv>{reason}</StyledDiv>
					</TagComponent>
				</div>

				<ButtonWrapper>
					<StyledButton onClick={buttonOnClick}>이전</StyledButton>
				</ButtonWrapper>
			</Wrap>
		</Wrapper>
	);
}

export default TableComponent;
