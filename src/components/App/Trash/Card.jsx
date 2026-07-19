import { History, Eye, Trash2 } from "lucide-react";
import useNotes from "../../../hooks/Notes";
import { useState } from "react";
import { RestoreDeletedNote } from "../../../api/NoteAPI";
import useAuth from "../../../hooks/Auth";
import toast from "react-hot-toast";

const Card = ({
	title,
	description,
	color,
	id,
	deletedAt,
	setShowViewModal,
	setShowDeleteModal = null,
	GetData,
}) => {
	const { COLORS } = useNotes();

	const [isLoading, setIsLoading] = useState(false);

	const { accessToken } = useAuth();
	const {
		setNoteID,
		setNoteTitle,
		setNoteDescription,
		setNoteSelectedColor,
	} = useNotes();

	// Used to calculate the time when the note was deletd
	const TimeCalc = () => {
		const delAt = new Date(deletedAt);
		const now = new Date();

		const diff = now - delAt;

		const minutes = Math.floor(diff / (1000 * 60));
		const hours = Math.floor(diff / (1000 * 60 * 60));
		const days = Math.floor(diff / (1000 * 60 * 60 * 24));

		if (days > 0) {
			return days === 1 ? "1 day ago" : `${days} days ago`;
		} else if (hours > 0) {
			return hours === 1 ? "1 hour ago" : `${hours} hour agos`;
		} else {
			return minutes === 1
				? "1 min ago"
				: !minutes
					? "Just now"
					: `${minutes} mins ago`;
		}
	};

	// Restore note handler

	const handleRestore = async () => {
		try {
			const res = await RestoreDeletedNote(id, accessToken);
			if (res.message === "Note restored successfully") {
				toast.success("Note restored successfully", {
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
			<div className="flex flex-col [@media(min-width:455px)]:flex-row w-full justify-between items-center">
				<div className="w-full font-semibold text-secondary-700 flex [@media(max-width:475px)]:justify-end justify-start">
					{TimeCalc()}
				</div>
				<div className="flex justify-end items-center gap-2 w-full">
					<span
						disabled={isLoading}
						title="View"
						onClick={() => {
							setShowViewModal(true);
							setNoteTitle(title);
							setNoteDescription(description);
							setNoteSelectedColor(color);
						}}
						className="text-green-600 disabled:cursor-not-allowed cursor-pointer"
					>
						<Eye size={20}></Eye>
					</span>
					<span
						disabled={isLoading}
						title="Restore"
						onClick={() => {
                            handleRestore()
                        }}
						className="text-primary-700 disabled:cursor-not-allowed cursor-pointer"
					>
						<History size={20}></History>
					</span>

					<span
						disabled={isLoading}
						title="Delete"
						onClick={() => {
							setNoteID(id);
							setShowDeleteModal && setShowDeleteModal(true);
						}}
						className="text-red-500 disabled:cursor-not-allowed cursor-pointer"
					>
						<Trash2 size={20}></Trash2>
					</span>
				</div>
			</div>
		</div>
	);
};

export default Card;
