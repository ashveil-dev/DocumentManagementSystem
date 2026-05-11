import DownloadExcelComponent from "../../../component/list/Footer/DownloadExcel";
import PaginationComponent from "../../../component/list/Footer/Pagination";
import { Wrapper } from "./Index.style";

function FooterComponent({
	downloadExcel,
	form,
	movePage,
	lastPage,
	postLimit,
	postLimitOnChange,
	isPossibleToPagination,
	currentPageOnSubmit,
	currentPage,
	totalPost,
}) {
	return (
		<Wrapper>
			<DownloadExcelComponent onClick={downloadExcel} />
			<PaginationComponent
				form={form}
				movePage={movePage}
				currentPage={currentPage}
				lastPage={lastPage}
				postLimit={postLimit}
				postLimitOnChange={postLimitOnChange}
				isPossibleToPagination={isPossibleToPagination}
				currentPageOnSubmit={currentPageOnSubmit}
			/>
			<div>
				보기 {currentPage}-{currentPage * postLimit} /{totalPost}
			</div>
		</Wrapper>
	);
}

export default FooterComponent;
