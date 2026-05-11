import styled from "styled-components";
import timeFormatter from "../../utils/timeFormatter";
import { useDispatch } from "react-redux";
import { setPosts } from "../../feature/List";
import { useRef, useState } from "react";


export const Wrapper = styled.div`
	display: flex;
	flex-direction: column;
	flex: 1 1 auto;
`;

export const StyledTable = styled.table`
	width: 100%;
	text-align: center;
	border-collapse: collapse;

	input[type="checkbox"] {
		accent-color: #ef3d66;
	}

	th {
		position: relative;
		padding: 10px 0px;
		box-sizing: border-box;
		border: none;
		outline: none;

		border-top: 1px solid black;
		border-bottom: 1px solid black;
	}

	th::after {
		content: "|";
		width: 5px;
		position: absolute;
		right: -3px;
	}

	th:last-child::after {
		content: "";
	}

    @media screen and (max-width: 768px) {
        th:nth-child(4)::after {
            content : "";
        }
    }

	td {
		line-height: 30px;
		padding: 0 10px;
		box-sizing: border-box;
	}

	th:nth-child(1),
	td:nth-child(1) {
		width: 6.5%;

		@media screen and (max-width: 768px) {
			width: 16%;
		}
	}

	th:nth-child(2),
	td:nth-child(2) {
		width: 6.5%;

		@media screen and (max-width: 768px) {
            display : none;
		}
	}

	th:nth-child(3),
	td:nth-child(3) {
		width: 20%;

		@media screen and (max-width: 768px) {
			width: 34%;
		}
	}

	th:nth-child(4),
	td:nth-child(4) {
		width: 33%;

		@media screen and (max-width: 768px) {
			width: 50%;
		}
	}

	td:nth-child(4) {
		text-align: left;
        @media screen and (max-width: 768px) {
            text-align: center;
    }
	}

    

	th:nth-child(5),
	td:nth-child(5) {
		width: 14%;

		@media screen and (max-width: 768px) {
            display : none;
		}
		}
	}

	th:nth-child(6),
	td:nth-child(6) {
		width: 20%;

		@media screen and (max-width: 768px) {
            display : none;
		}
	}
`;

export const StyledTr = styled.tr`
	cursor: pointer;
	background-color: ${(props) =>
		props.selected ? "#ffeb3a" : "transparent"};
`;

export const EmptyWrap = styled.div`
	flex: 1 1 auto;
	margin-top: 10px;
`;

export const MessageBoxWrapper = styled.div`
	z-index: 1;
	position: fixed;
	width: 100%;
	height: 100%;
	left: 0;
	top: 0;
	background: rgba(255, 255, 255, 0.6);
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const MessageBoxWrap = styled.div`
	width: 320px;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 25px;
	background-color: white;
	border-radius: 10px;
	box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);
	-webkit-box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);
	-moz-box-shadow: 1px 1px 24px 2px rgba(0, 0, 0, 0.3);

	& > div:first-child {
		margin-bottom: 20px;
		font-size: 20px;
	}
`;

export const ButtonWrapper = styled.div`
	width: 100%;
	display: flex;
	gap: 7px;
	justify-content: space-between;
	margin-bottom: 10px;

	& > button {
		width: 100%;
		height: 30px;
		cursor: pointer;
		border: 1px solid rgba(1, 1, 1, 0.1);
		border-radius: 5px;
		display: block;
		background-color: transparent;
	}
`;

function TableComponent({
	posts = [],
	onClick,
	onCheckBoxClick,
	showMessageBox,
	editOnClick,
	showOnClick,
	closeOnClick,
}) {
	const dispatch = useDispatch();
	const [isSelectedAll, setIsSelectedAll] = useState(false);
	const ref = useRef(null);

	return (
		<Wrapper>
			<StyledTable>
				<thead>
					<tr>
						<th>
							<input
								type="checkbox"
								ref={ref}
								onClick={(e) => {
									e.preventDefault();
									setIsSelectedAll(!isSelectedAll);
									
									const tempPosts = posts.map(post => ({...post, selected : !isSelectedAll}))
									dispatch(setPosts(tempPosts));
								}}
							/>
						</th>
						<th>NO</th>
						<th>메일 유형</th>
						<th>메일 발송 제목</th>
						<th>메일 사용여부</th>
						<th>수정일</th>
					</tr>
				</thead>
				<tbody>
					{posts.map((post) => {
						return (
							<StyledTr
								key={post.mailUid}
								selected={post.selected}
								onClick={onClick(post.mailUid)}
							>
								<td>
									<input
										type="checkbox"
										value={post.selected}
										checked={post.selected}
										onClick={(e) => {
											e.stopPropagation();
											onCheckBoxClick(post.mailUid);
										}}
									/>
								</td>
								<td>{post.mailUid}</td>
								<td>{post.mailType}</td>
								<td>{post.mailTitle}</td>
								<td>
									{post.ismailIUse === "Y"
										? "사용"
										: "미사용"}
								</td>
								<td>
									{timeFormatter(
										new Date(post.modificationDate)
									)}
								</td>
							</StyledTr>
						);
					})}
				</tbody>
			</StyledTable>
			<EmptyWrap />
			{showMessageBox && (
				<MessageBoxWrapper>
					<MessageBoxWrap>
						<div>
							<span>게시글</span>
						</div>
						<ButtonWrapper>
							<button onClick={editOnClick}>수정하기</button>
							<button onClick={showOnClick}>게시글 보기</button>
						</ButtonWrapper>
						<ButtonWrapper>
							<button onClick={closeOnClick}>닫기</button>
						</ButtonWrapper>
					</MessageBoxWrap>
				</MessageBoxWrapper>
			)}
		</Wrapper>
	);
}

export default TableComponent;
