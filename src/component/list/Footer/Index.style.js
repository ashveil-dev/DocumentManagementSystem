import styled from "styled-components";
export const Wrapper = styled.div`
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	padding: 8px 17px;
	background: #d9dae3;
	gap: 10px;

	@media screen and (max-width: 470px) {
		flex-direction: column;
		align-items: center;
	}
`;
