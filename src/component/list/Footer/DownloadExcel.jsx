import DownloadIcon from "../../../assets/icon/download.svg";
import { Wrapper } from "./DownloadExcel.style";

function DownloadExcelComponent({ onClick }) {
	return (
		<Wrapper onClick={onClick}>
			<span>
				<img src={DownloadIcon} alt="" />
			</span>
			<span>엑셀저장</span>
		</Wrapper>
	);
}

export default DownloadExcelComponent;
