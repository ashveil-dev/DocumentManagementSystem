import styled from "styled-components";
import Form, { Field } from "rc-field-form";
import Input from "../common/Input";
import typeIcon from "../../assets/icon/type.png";
import titleIcon from "../../assets/icon/title.png";
import contentIcon from "../../assets/icon/content.png";

export const Wrapper = styled.div`
	z-index: 1;
	position: fixed;
	width: 100%;
	height: 100%;

	top: 0;
	background: rgba(255, 255, 255, 0.6);
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const Wrap = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 25px;
	background-color: white;
	border-radius: 10px;
	box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);
	-webkit-box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);
	-moz-box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);
`;

export const FormWrapper = styled.div`
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	padding: 5px 15px;

	& > input {
		width: 300px;
		height: 30px;
		padding: 0px 10px;
		outline: none;
	}
`;

export const ButtonWrapper = styled.div`
	width: 100%;
	display: flex;
	justify-content: space-between;

	& > button {
		width: 100%;
		height: 30px;
		cursor: pointer;
		border: none;
		display: block;
		background-color: transparent;
	}
`;

function SearchBarComponent({ form, onSubmit, onClose }) {
	return (
		<Wrapper>
			<Wrap>
				<div>
					<span>검색하기</span>
				</div>
				<Form form={form} onFinish={onSubmit}>
					<FormWrapper onSubmit={onSubmit}>
						<Field name="mailType">
							<Input
								icon={typeIcon}
								labelName="메일 유형"
								placeholder="메일 유형을 입력해주세요"
							/>
						</Field>
						<Field name="mailTitle">
							<Input
								labelName="메일 제목"
								placeholder="메일 제목을 입력해주세요"
								icon={titleIcon}
							/>
						</Field>
						<Field name="ismailIUse">
							<Input
								icon={contentIcon}
								labelName="메일 사용 여부"
								placeholder="Y or N을 입력해주세요"
							/>
						</Field>
						<ButtonWrapper>
							<button type="submit">제출</button>
							<button type="button" onClick={onClose}>
								닫기
							</button>
						</ButtonWrapper>
					</FormWrapper>
				</Form>
			</Wrap>
		</Wrapper>
	);
}

export default SearchBarComponent;
