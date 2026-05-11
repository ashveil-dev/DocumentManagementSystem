import TagComponent from "../../component/post/Tag";
import PreviewIcon from "../../assets/icon/preview.svg";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Form, { Field } from "rc-field-form";
import { useState } from "react";
import {
	Wrapper,
	Wrap,
	StyledSelect,
	MailIUseWrapper,
	MailContentWrapper,
	StyledInput,
	PreviewWrapper,
	ButtonWrapper,
	StyledButton,
} from "./Table.style";

const toolbarOptions = [
	[
		{ size: ["small", false, "large", "huge"] },
		"bold",
		"italic",
		"underline",
		"strike",
		"blockquote",
		"code-block",
	], // toggled buttons

	[{ list: "ordered" }, { list: "bullet" }],

	[{ color: [] }, { background: [] }], // dropdown with defaults from theme
	[{ font: [] }],
	[{ align: [] }],

	["link", "image"],
	["clean"],
];
const editorOptions = {
	modules: {
		toolbar: toolbarOptions,
	},
};

function TableComponent({
	form,
	ismailIUse,
	ismailIUseOnChange,
	showPreview,
	onSubmit,
}) {
	const [editor, setEditor] = useState("");

	return (
		<Wrapper>
			<Wrap>
				<Form form={form} onFinish={onSubmit}>
					<div>
						<TagComponent title="메일 유형">
							<Field name="mailType">
								<StyledSelect defaultValue="Notification">
									<option>Notification</option>
									<option>Marketing</option>
								</StyledSelect>
							</Field>
						</TagComponent>

						<TagComponent title="메일 사용여부">
							<Field name="ismailIUse">
								<MailIUseWrapper>
									<label>
										<input
											type="radio"
											id="ismailIUseY"
											value="Y"
											onChange={ismailIUseOnChange}
											name="ismailIUse"
											checked={ismailIUse === "Y"}
										/>
										<span>사용</span>
									</label>

									<label>
										<input
											type="radio"
											id="ismailIUseN"
											value="N"
											onClick={ismailIUseOnChange}
											name="ismailIUse"
											checked={ismailIUse === "N"}
										/>
										<span>미사용</span>
									</label>
								</MailIUseWrapper>
							</Field>
						</TagComponent>
					</div>
					<div>
						<TagComponent title="메일 발송제목">
							<Field name="mailTitle">
								<StyledInput type="text" />
							</Field>
						</TagComponent>
					</div>
					<MailContentWrapper>
						<TagComponent title="메일 내용">
							<Field name="mailContent">
								<ReactQuill
									theme="snow"
									modules={editorOptions.modules}
									value={editor}
									onChange={setEditor}
								/>
							</Field>
						</TagComponent>
					</MailContentWrapper>
					<div>
						<TagComponent title="변경사유">
							<Field name="reason">
								<StyledInput type="text" />
							</Field>
						</TagComponent>
					</div>
					<PreviewWrapper onClick={showPreview}>
						<button type="button">
							<span>
								<img src={PreviewIcon} alt="" />
							</span>
							<span>미리보기</span>
						</button>
					</PreviewWrapper>

					<ButtonWrapper>
						<StyledButton type="submit">저장</StyledButton>
					</ButtonWrapper>
				</Form>
			</Wrap>
		</Wrapper>
	);
}

export default TableComponent;
