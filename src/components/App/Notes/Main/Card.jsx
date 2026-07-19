import { Edit, Eye, Trash2 } from "lucide-react";
import useNotes from "../../../../hooks/Notes";
import { useState } from "react";
import toast from "react-hot-toast";
import { DeleteNote } from "../../../../api/NoteAPI";
import useAuth from "../../../../hooks/Auth";

const Card = ({
	title,
	description,
	color,
	id,
	permissions = null,
	setPermissionsEdit = null,
	setTypeOfModal,
	setShowModal,
	setShowViewModal,
	isDeleted = null,
	obj = null,
	GetData,
}) => {
	const { COLORS } = useNotes();
	const { accessToken } = useAuth();

	const {
		setNoteID,
		setNoteTitle,
		setNoteDescription,
		setNoteSelectedColor,
		setNoteAddedCollaborators,
	} = useNotes();

	const [isLoading, setIsLoading] = useState(false);
	const handleDelete = async () => {
		setIsLoading(true);
		try {
			const res = await DeleteNote(id, accessToken);
			if (res.message === "Note deleted successfully") {
				toast.success("Note deleted successfully", {
					style: {
						maxWidth: "fit-content",
					},
					iconTheme: {
						primary: "#4a12f3",
					},
				});
				setIsLoading(false);
				GetData();

				return;
			}
		} catch (error) {
			setIsLoading(false);
			if (Array.isArray(error.response.data.errors)) {
				error.response.data.errors.map((e) => toast.error(e.msg));
			} else if (error.response) {
				return toast.error(error.response.data.message);
			} else {
				return toast.error(error.message);
			}
		}
	};
	return (
		<div
			className={`flex break-inside-avoid flex-col ${COLORS.filter((e) => e.name === color)[0].lightBg} ${COLORS.filter((e) => e.name === color)[0].darkBg} p-4 justify-between items-center gap-1 w-full rounded-2xl shadow-md hover:shadow-lg sm:hover:scale-105 ease-in-out duration-300`}
		>
			<h3 className="text-lg font-medium w-full text-start line-clamp-3 wrap-anywhere">
				{title}
			</h3>
			<pre className="font-serif text-sm w-full text-start text-secondary-900 whitespace-pre-wrap wrap-anywhere">
				{description}
			</pre>
			<div className="flex justify-end items-center gap-2 w-full">
				<span
					title="View"
					disabled={isLoading}
					onClick={() => {
						setShowViewModal(true);
						setNoteTitle(title);
						setNoteDescription(description);
						setNoteSelectedColor(color);
						obj && setNoteAddedCollaborators(obj.collaborators);
					}}
					className="text-green-600 cursor-pointer"
				>
					<Eye size={20}></Eye>
				</span>
				{permissions === "Editor" || permissions === null ? (
					<span
						title="Edit"
						disabled={isLoading}
						onClick={() => {
							setShowModal(true);
							setTypeOfModal("Edit");
							setNoteID(id);
							setNoteTitle(title);
							setNoteDescription(description);
							setNoteSelectedColor(color);
							obj && setNoteAddedCollaborators(obj.collaborators);
							setPermissionsEdit &&
								setPermissionsEdit(permissions);
						}}
						className="text-primary-700 cursor-pointer"
					>
						<Edit size={20}></Edit>
					</span>
				) : permissions === "Viewer" || isDeleted ? null : null}
				{!permissions ? (
					<span
						title="Delete"
						disabled={isLoading}
						onClick={() => {
							setNoteID(id);
							handleDelete();
						}}
						className="text-red-500 cursor-pointer"
					>
						<Trash2 size={20}></Trash2>
					</span>
				) : null}
			</div>
		</div>
	);
};

export default Card;
