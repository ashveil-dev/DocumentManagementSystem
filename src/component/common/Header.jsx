import styled from "styled-components";
import { Link } from "react-router-dom";

export const Wrapper = styled.div`
	width: 100%;
	padding: 10px 20px;
	background-color: #2e3e76;
`;

export const Wrap = styled.div`
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	color: white;
	font-size: 12px;
	position: relative;
`;

export const IconWrap = styled.span`
	position: relative;
	top: 2.5px;
	margin-right: 3px;
`;

function HeaderComponent({ title, icon }) {
	return (
		<Wrapper>
			<Wrap>
				<div>
					<IconWrap>
						<img src={icon} alt="" />
					</IconWrap>
					<span>{title}</span>
				</div>
				<div>
					<span>
						<Link to="/">홈</Link>
					</span>
				</div>
			</Wrap>
		</Wrapper>
	);
}

export default HeaderComponent;
