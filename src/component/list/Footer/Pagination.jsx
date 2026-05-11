import Form, { Field } from "rc-field-form";
import LeftArrow from "../../../assets/icon/leftArrow.svg";
import LeftDoubleArrow from "../../../assets/icon/leftDoubleArrow.svg";
import rightArrow from "../../../assets/icon/rightArrow.svg";
import rightDoubleArrow from "../../../assets/icon/rightDoubleArrow.svg";
import {
	Wrapper,
	CurrentPageWrapper,
	MoveIconWrapper,
	LimitWrapper,
} from "./Pagination.style";

function PaginationComponent({
	form,
	movePage,
	lastPage,
	currentPage,
	postLimit,
	postLimitOnChange,
	isPossibleToPagination,
	currentPageOnSubmit,
}) {
	return (
		<Wrapper>
			<MoveIconWrapper
				opacity={isPossibleToPagination.firstPage ? "1" : ".3"}
				onClick={movePage("first")}
			>
				<img src={LeftDoubleArrow} alt="" />
			</MoveIconWrapper>
			<MoveIconWrapper
				opacity={isPossibleToPagination.previousPage ? "1" : ".3"}
				onClick={movePage("prev")}
			>
				<img src={LeftArrow} alt="" />
			</MoveIconWrapper>

			<Form form={form} onFinish={currentPageOnSubmit}>
				<CurrentPageWrapper>
					<div>
						페이지{" "}
						<Field name="currentPageValue">
							<input type="number" defaultValue={currentPage} />
						</Field>{" "}
						/ {lastPage}
						<input type="submit" style={{ visibility: "hidden" }} />
					</div>
				</CurrentPageWrapper>
			</Form>
			<MoveIconWrapper
				opacity={isPossibleToPagination.nextPage ? "1" : ".3"}
				onClick={movePage("next")}
			>
				<img src={rightArrow} alt="" />
			</MoveIconWrapper>
			<MoveIconWrapper
				opacity={isPossibleToPagination.lastPage ? "1" : ".3"}
				onClick={movePage("last")}
			>
				<img src={rightDoubleArrow} alt="" />
			</MoveIconWrapper>
			<LimitWrapper>
				<select value={postLimit} onChange={postLimitOnChange}>
					<option>10</option>
					<option>20</option>
					<option>30</option>
					<option>50</option>
					<option>80</option>
					<option>100</option>
				</select>
			</LimitWrapper>
		</Wrapper>
	);
}

export default PaginationComponent;
