import { useEffect, useState } from "react";
import SearchBar from "../../components/App/Notes/Main/SearchBar";
import useNotes from "../../hooks/Notes";
import ViewModal from "../../components/App/Notes/Modal/ViewModal";
import TrashDisplay from "../../components/App/Trash/TrashDisplay";
import NoTrash from "../../components/App/Trash/NoTrash";
import DeleteModal from "../../components/App/Trash/DeleteModal";

const Trash = ({ GetData }) => {
	// Get the data again when the page is loaded
	useEffect(() => {
		GetData();
	}, []); //eslint-disable-line

	// States to show modals

	const [showViewModal, setShowViewModal] = useState(false);
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	// Storing Search Value
	const [searchValue, setSearchValue] = useState("");
	// Note
	const { setNoteID, deletedNotes } = useNotes();

	// Cancel Delete Modal
	const CancelDelete = () => {
		setNoteID(null);
		setShowDeleteModal(false);
	};
	return (
		<>
			<SearchBar
				ph={"Search deleted notes..."}
				searchValue={searchValue}
				setSearchValue={setSearchValue}
			></SearchBar>

			{deletedNotes && deletedNotes.length > 0 ? (
				<TrashDisplay
					setShowViewModal={setShowViewModal}
					deletedNotes={deletedNotes}
					GetData={GetData}
					setShowDeleteModal={setShowDeleteModal}
					searchValue={searchValue}
				></TrashDisplay>
			) : (
				<NoTrash></NoTrash>
			)}
			{/* {showModal && (
				<NoteModal
				Cancel={Cancel}
				typeOfModal={typeOfModal}
				GetData={GetData}
				permissionsEdit={permissionsEdit}
				></NoteModal>
				)} */}
			{showDeleteModal && (
				<DeleteModal
					CancelDelete={CancelDelete}
					GetData={GetData}
				></DeleteModal>
			)}
			{showViewModal && (
				<ViewModal setShowViewModal={setShowViewModal}></ViewModal>
			)}
		</>
	);
};

export default Trash;
