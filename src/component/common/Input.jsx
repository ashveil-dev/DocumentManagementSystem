import styled from "styled-components";

export const Wrapper = styled.div`
	font-size: 15px;
	padding: 10px;
	font-family: "Orbit-Regular";
`;

export const StyledLabel = styled.div`
	margin-bottom: 5px;
`;

export const InputWrapper = styled.div`
	position: relative;
	border-bottom: 2px solid #d9d9d9;

	&::before {
		position: absolute;
		height: 100%;
		content: "";
		width: 0px;

		transition: width 0.4s;
	}

	&:hover,
	&:focus {
		& img {
			opacity: 1;
		}
		&::before {
			width: 100%;
			border-bottom: 2px solid #333;
		}
		& input::placeholder {
			color: #333;
		}
	}
`;

export const ImageWrapper = styled.div`
	position: absolute;
	left: 0;
	height: 100%;
	display: flex;
	align-items: center;

	& > img {
		position: relative;
		top: -2px;
		width: 30px;
		height: 30px;
		opacity: 0.3;
	}
`;

export const StyledInput = styled.input`
	font-size: 16px;
	color: #333;
	line-height: 1.2;
	display: block;
	width: 100%;
	height: 55px;
	background: 0 0;
	padding: 0 7px 0 40px;
	border: none;
	outline: none;
	position: relative;
	top: 1px;
`;

function InputComponent({ icon, labelName, ...inputOptions }) {
	return (
		<Wrapper>
			<div>
				<StyledLabel>
					<span>{labelName}</span>
				</StyledLabel>
				<InputWrapper tabIndex="0">
					<ImageWrapper>
						<img src={icon} alt="icon" />
					</ImageWrapper>
					<StyledInput {...inputOptions} />
				</InputWrapper>
			</div>
		</Wrapper>
	);
}

export default InputComponent;
