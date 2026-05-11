import styled from "styled-components";
import { Link } from "react-router-dom";
import ButtonComponent from "../../component/list/Button";

export const Wrapper = styled.div`
	display: flex;
	justify-content: space-between;
	padding: 11px 15px;

	& > span {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.current-list-num {
		padding: 3px 5px;
		border-radius: 5px;
		background: #daebff;
		color: #5e8ec7;
		font-size: 10px;
		font-weight: 700;
		margin-right: 10px;
	}

	.email-type {
		color: #191919;
		font-size: 12px;
		font-weight: 500;
	}

	@media screen and (max-width: 430px) {
		display: block;

		& > div {
			margin-bottom: 10px;
		}
	}
`;

export const ButtonWrapper = styled.div`
	display: flex;
	gap: 7px;
`;

function StatusBarComponent({
	listNum,
	mailType,
	searchButtonOnClick,
	deleteButtonOnClick,
}) {
	return (
		<Wrapper>
			<div>
				<span className="current-list-num">현재 등록 : {listNum}</span>
				<span className="email-type">{mailType} 유형입니다.</span>
			</div>
			<ButtonWrapper>
				<ButtonComponent onClick={searchButtonOnClick}>
					검색
				</ButtonComponent>
				<Link to="/post">
					<ButtonComponent>등록</ButtonComponent>
				</Link>
				<ButtonComponent onClick={deleteButtonOnClick}>
					삭제
				</ButtonComponent>
			</ButtonWrapper>
		</Wrapper>
	);
}

export default StatusBarComponent;
