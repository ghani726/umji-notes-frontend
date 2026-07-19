import { ChevronDown, ChevronUp } from "lucide-react";
import useNotes from "../../../hooks/Notes";
import { useState } from "react";
import Card from "../Notes/Main/Card";
// import Card from "./Card";
const SharedDisplay = ({
	setTypeOfModal,
	setShowModal,
	setShowViewModal,
	setPermissionsEdit,
	searchValue,
}) => {
	const { sharedNotes } = useNotes();

	const [showEditable, setShowEditable] = useState(true);
	const [showViewable, setShowViewable] = useState(true);

	return (
		<div className="w-full h-full flex flex-col justify-start items-center gap-4">
			{/* {requests.map((req) => {
				
			})} */}
			<h4
				onClick={() => {
					setShowEditable((prev) => !prev);
				}}
				className="flex cursor-pointer justify-between w-full text-secondary-700 items-center gap-2 duration-300 ease-in-out"
			>
				Editable <span className="w-full h-px bg-secondary-500"></span>{" "}
				{showEditable ? (
					<ChevronDown size={20}></ChevronDown>
				) : (
					<ChevronUp size={20}></ChevronUp>
				)}
			</h4>
			{showEditable && (
				<div className="w-full animate-fade-in h-auto columns-2 sm:columns-[230px] space-y-2 sm:space-y-4 gap-2 sm:gap-4">
					{searchValue
						? sharedNotes.length > 0 &&
							sharedNotes.map((sn) => {
								if (
									sn.title
										.toLowerCase()
										.includes(searchValue.toLowerCase()) ||
									sn.description
										.toLowerCase()
										.includes(searchValue.toLowerCase())
								) {
									if (sn.permissions === "Viewer") return;
									return (
										<Card
											key={sn._id}
											title={sn.title}
											description={sn.description}
											color={sn.color}
											id={sn._id}
											permissions={sn.permissions}
											setTypeOfModal={setTypeOfModal}
											setShowModal={setShowModal}
											setShowViewModal={setShowViewModal}
											setPermissionsEdit={
												setPermissionsEdit
											}
										></Card>
									);
								}
							})
						: sharedNotes.length > 0 &&
							sharedNotes.map((sn) => {
								if (sn.permissions === "Viewer") return;
								return (
									<Card
										key={sn._id}
										title={sn.title}
										description={sn.description}
										color={sn.color}
										id={sn._id}
										permissions={sn.permissions}
										setTypeOfModal={setTypeOfModal}
										setShowModal={setShowModal}
										setShowViewModal={setShowViewModal}
										setPermissionsEdit={setPermissionsEdit}
									></Card>
								);
							})}
				</div>
			)}
			<h4
				onClick={() => {
					setShowViewable((prev) => !prev);
				}}
				className="flex cursor-pointer justify-between w-full text-secondary-700 items-center gap-2 duration-300 ease-in-out"
			>
				Viewable <span className="w-full h-px bg-secondary-500"></span>{" "}
				{showViewable ? (
					<ChevronDown size={20}></ChevronDown>
				) : (
					<ChevronUp size={20}></ChevronUp>
				)}
			</h4>
			{showViewable && (
				<div className="w-full animate-fade-in h-auto columns-2 sm:columns-[230px] space-y-2 sm:space-y-4 gap-2 sm:gap-4">
					{searchValue
						? sharedNotes.length > 0 &&
							sharedNotes.map((sn) => {
								if (
									sn.title
										.toLowerCase()
										.includes(searchValue.toLowerCase()) ||
									sn.description
										.toLowerCase()
										.includes(searchValue.toLowerCase())
								) {
									if (sn.permissions === "Editor") return;
									return (
										<Card
											key={sn._id}
											title={sn.title}
											description={sn.description}
											color={sn.color}
											id={sn._id}
											permissions={sn.permissions}
											setTypeOfModal={setTypeOfModal}
											setShowModal={setShowModal}
											setShowViewModal={setShowViewModal}
											setPermissionsEdit={
												setPermissionsEdit
											}
										></Card>
									);
								}
							})
						: sharedNotes.length > 0 &&
							sharedNotes.map((sn) => {
								if (sn.permissions === "Editor") return;
								return (
									<Card
										key={sn._id}
										title={sn.title}
										description={sn.description}
										color={sn.color}
										id={sn._id}
										permissions={sn.permissions}
										setTypeOfModal={setTypeOfModal}
										setShowModal={setShowModal}
										setShowViewModal={setShowViewModal}
										setPermissionsEdit={setPermissionsEdit}
									></Card>
								);
							})}
				</div>
			)}
		</div>
	);
};

export default SharedDisplay;
