import { useState } from "react";
import NoteContext from "./NoteContext";
const NoteProvider = ({ children }) => {
	// Data stored by the Get Notes API Call
	const [notes, setNotes] = useState([]);
	const [sharedNotes, setSharedNotes] = useState([]);
	const [deletedNotes, setDeletedNotes] = useState([]);
	const [requests, setRequests] = useState([]);
	const COLORS = [
		{
			id: "default",
			name: "Default",
			lightBg: "bg-white",
			darkBg: "dark:bg-[#222]",
		},
		{
			id: "coral",
			name: "Coral",
			lightBg: "bg-[#fbafa9]",
			darkBg: "dark:bg-[#76162f]",
		},
		{
			id: "peach",
			name: "Peach",
			lightBg: "bg-[#f39e77]",
			darkBg: "dark:bg-[#692b1f]",
		},
		{
			id: "sand",
			name: "Sand",
			lightBg: "bg-[#fef8b9]",
			darkBg: "dark:bg-[#7d4b03]",
		},
		{
			id: "mint",
			name: "Mint",
			lightBg: "bg-[#e3f7d3]",
			darkBg: "dark:bg-[#264d3b]",
		},
		{
			id: "sage",
			name: "Sage",
			lightBg: "bg-[#b5dcd2]",
			darkBg: "dark:bg-[#0c625d]",
		},
		{
			id: "fog",
			name: "Fog",
			lightBg: "bg-[#d5e5ed]",
			darkBg: "dark:bg-[#256377]",
		},
		{
			id: "storm",
			name: "Storm",
			lightBg: "bg-[#afcddd]",
			darkBg: "dark:bg-[#294255]",
		},
		{
			id: "dusk",
			name: "Dusk",
			lightBg: "bg-[#d3bfdb]",
			darkBg: "dark:bg-[#472f5b]",
		},
		{
			id: "blossom",
			name: "Blossom",
			lightBg: "bg-[#f7e3dd]",
			darkBg: "dark:bg-[#6c384f]",
		},
		{
			id: "clay",
			name: "Clay",
			lightBg: "bg-[#e9e3d5]",
			darkBg: "dark:bg-[#4a453b]",
		},
		{
			id: "chalk",
			name: "Chalk",
			lightBg: "bg-[#eeeff0]",
			darkBg: "dark:bg-[#444]",
		},
	];

	// Edit Note
	const [noteID, setNoteID] = useState(null);
	const [noteTitle, setNoteTitle] = useState("");
	const [noteDescription, setNoteDescription] = useState("");
	const [noteSelectedColor, setNoteSelectedColor] = useState("Default");
	const [noteAddedCollaborators, setNoteAddedCollaborators] = useState([]);
	return (
		<>
			<NoteContext.Provider
				value={{
					notes,
					setNotes,
					sharedNotes,
					setSharedNotes,
					deletedNotes,
					setDeletedNotes,
					requests,
					setRequests,
					COLORS,
					noteID,
					setNoteID,
					noteTitle,
					setNoteTitle,
					noteDescription,
					setNoteDescription,
					noteSelectedColor,
					setNoteSelectedColor,
					noteAddedCollaborators,
					setNoteAddedCollaborators,
				}}
			>
				{children}
			</NoteContext.Provider>
		</>
	);
};

export default NoteProvider;
