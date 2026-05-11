import styled from "styled-components";

export const Wrapper = styled.div`
	display: flex;
	align-items: center;
`;

export const CurrentPageWrapper = styled.div`
	margin: 0 8px;
	position: relative;
	top: -1px;

	& input {
		text-align: center;
		position: relative;
		top: -1px;
		width: 30px;
		font-size: 15px;

		&::-webkit-outer-spin-button,
		&::-webkit-inner-spin-button {
			-webkit-appearance: none;
			margin: 0;
		}
		& {
			appearance: textfield;
		}
	}

	& input[type="submit"] {
		width: 0;
	}
`;

export const MoveIconWrapper = styled.span`
	cursor: ${(props) => (props.opacity === "1" ? "pointer" : "default")};
	img {
		opacity: ${(props) => props.opacity};
	}
`;

export const LimitWrapper = styled.span`
	& > select {
		position: relative;
		margin-left: 10px;
		top: -1.5px;
	}
`;
