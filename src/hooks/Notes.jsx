import { useContext } from "react";
import NoteContext from "../contexts/NoteContext";
const useNotes = () => {
	const Notes = useContext(NoteContext)
	return Notes
};

export default useNotes;
