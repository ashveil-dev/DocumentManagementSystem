import styled from "styled-components";

export const Wrapper = styled.div`
	width: 100%;
	flex: 1 1 auto;
	padding: 12px 10px;
`;

export const Wrap = styled.div`
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;

	& > form {
		flex: 1 1 auto;
		display: flex;
		flex-direction: column;
	}

	& > form > div {
		display: flex;
		flex-wrap: wrap;
	}
`;

export const StyledSelect = styled.select`
	width: 100%;
	outline: none;
	border: none;
`;

export const MailIUseWrapper = styled.div`
	color: #191919;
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

export const MailContentWrapper = styled.div`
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

export const StyledInput = styled.input`
	width: 100%;
	height: 30px;
	border-radius: 5px;
	border: 1px solid #ccd0e7;
	background: #f2f4f7;
	padding: 10px 10px;
	outline: none;
`;

export const PreviewWrapper = styled.div`
	padding: 10px 10px;
	display: flex;
	justify-content: flex-end;
	border: 1px solid #ccd0e7;
	background: #f2f4f7;

	& > button {
		cursor: pointer;
		padding: 5px 20px;
		border-radius: 5px;
		border: 1px solid #b2b6c9;
		background: #fff;
	}

	& span:first-child {
		margin-right: 5px;
		position: relative;
		top: 1px;
	}
`;

export const ButtonWrapper = styled.div`
	display: flex;
	justify-content: center;
	margin-top: 10px;
	margin-bottom: 20px;
`;

export const StyledButton = styled.button`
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
