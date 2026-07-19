// import { useEffect, useState } from "react";
import useNotes from "../../../../hooks/Notes";
import Card from "./Card";

const NotesDisplay = ({
	setTypeOfModal,
	setShowModal,
	setShowDeleteModal,
	searchValue,
	setShowViewModal,
	GetData,
}) => {
	const { notes } = useNotes();

	return (
		<div className="w-full ease-in-out duration-300 h-auto columns-2 sm:columns-[230px] space-y-2 sm:space-y-4 gap-2 sm:gap-4">
			{searchValue
				? notes.map((e) => {
						if (
							e.title
								.toLowerCase()
								.includes(searchValue.toLowerCase()) ||
							e.description
								.toLowerCase()
								.includes(searchValue.toLowerCase())
						) {
							return (
								<Card
									title={e.title}
									description={e.description}
									key={e._id}
									id={e._id}
									color={e.color}
									obj={e}
									setTypeOfModal={setTypeOfModal}
									setShowModal={setShowModal}
									setShowDeleteModal={setShowDeleteModal}
									setShowViewModal={setShowViewModal}
									GetData={GetData}
								></Card>
							);
						}
					})
				: notes.map((note) => {
						return (
							<Card
								title={note.title}
								description={note.description}
								key={note._id}
								id={note._id}
								color={note.color}
								obj={note}
								setTypeOfModal={setTypeOfModal}
								setShowModal={setShowModal}
								setShowDeleteModal={setShowDeleteModal}
								setShowViewModal={setShowViewModal}
								GetData={GetData}
							></Card>
						);
					})}
		</div>
	);
};

export default NotesDisplay;
