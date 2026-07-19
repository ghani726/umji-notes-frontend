import { useEffect, useState } from "react";
import SearchBar from "../../components/App/Notes/Main/SearchBar";
import NoShared from "../../components/App/Shared/NoShared";
import SharedDisplay from "../../components/App/Shared/SharedDisplay";

import useNotes from "../../hooks/Notes";
import NoteModal from "../../components/App/Notes/Modal/NoteModal";
import ViewModal from "../../components/App/Notes/Modal/ViewModal";

const Shared = ({ GetData }) => {
	// Get the data again when the page is loaded
	useEffect(() => {
		GetData();
	}, []); //eslint-disable-line

	const { sharedNotes } = useNotes();

	// This is used to prevent the edit modal from showing Collaborator Box
	const [permissionsEdit, setPermissionsEdit] = useState("Viewer");
	const [searchValue, setSearchValue] = useState("")

	// Edit and View Modal States
	const [showModal, setShowModal] = useState(false);
	const [typeOfModal, setTypeOfModal] = useState("Edit");
	const [showViewModal, setShowViewModal] = useState(false);

	// Note
	const {
		setNoteID,
		setNoteTitle,
		setNoteDescription,
		setNoteSelectedColor,
		setNoteAddedCollaborators,
	} = useNotes();

	// Cancel Edit Modal
	const Cancel = () => {
		setShowModal((prev) => !prev);
		setTypeOfModal("Add");
		setNoteID(null);
		setNoteTitle("");
		setNoteDescription("");
		setNoteSelectedColor("Default");
		setNoteAddedCollaborators([]);
	};
	return (
		<>
			<SearchBar ph={"Search shared notes..."} searchValue={searchValue} setSearchValue={setSearchValue}></SearchBar>
			{sharedNotes.length > 0 ? (
				<SharedDisplay
					searchValue={searchValue}
					setTypeOfModal={setTypeOfModal}
					setShowModal={setShowModal}
					setShowViewModal={setShowViewModal}
					setPermissionsEdit={setPermissionsEdit}
				></SharedDisplay>
			) : (
				<NoShared></NoShared>
			)}

			{showModal && (
				<NoteModal
					Cancel={Cancel}
					typeOfModal={typeOfModal}
					GetData={GetData}
					permissionsEdit={permissionsEdit}
				></NoteModal>
			)}
			{showViewModal && (
				<ViewModal setShowViewModal={setShowViewModal}></ViewModal>
			)}
		</>
	);
};

export default Shared;
