import { X } from "lucide-react";
import ColCard from "./ColCard";

import useNotes from "../../../../hooks/Notes";

const ViewModal = ({ setShowViewModal }) => {
	// Input from Card
	const {
		COLORS,
		noteTitle,
		noteDescription,
		noteSelectedColor,
		noteAddedCollaborators,
	} = useNotes();

	return (
		<div
			onClick={() => {
				setShowViewModal(false);
			}}
			className="fixed inset-0 z-5 backdrop-blur-sm flex justify-center items-center"
		>
			<div
				className={`flex max-h-9/10 overflow-auto ease-in-out duration-300 animate-fade-in flex-col justify-between items-center ${noteSelectedColor !== "Default" ? `${COLORS.filter((e) => e.name === noteSelectedColor)[0].lightBg} ${COLORS.filter((e) => e.name === noteSelectedColor)[0].darkBg}` : `bg-white dark:bg-[#222]`}  shadow-[0_0_10px_rgba(0,0,0,0.3)] p-4 rounded-2xl w-[90%] md:w-2/3 lg:w-1/2 gap-4 dark:text-white`}
			>
				{/* Header */}

				<div className="flex justify-between items-center w-full">
					<h2 className="font-bold text-2xl text-primary-700 dark:text-primary-300">
						View Note
					</h2>
					<span
						onClick={() => {
							setShowViewModal(false);
						}}
						className="text-secondary-600 hover:text-red-600 duration-300 ease-in-out"
					>
						<X></X>
					</span>
				</div>

				{/* Title and Note description */}

				<p
					className="border-none px-1 resize-none field-sizing-content h-auto outline-none max-h-40 w-full text-xl min-h-6 font-medium scrollbar-thin scrollbar-thumb-primary-700 dark:scrollbar-thumb-primary-300"
					placeholder="Title"
				>
					{noteTitle}
				</p>

				<pre
					className="border-none scrollbar-thin scrollbar-thumb-primary-700 dark:scrollbar-thumb-primary-300 max-h-52 md:max-h-100 outline-none w-full text-sm"
					placeholder="Take a note..."
				>
					{noteDescription}
				</pre>

				{/* Collaborators Area */}

				{noteAddedCollaborators && noteAddedCollaborators.length > 0 && (
					<fieldset className="flex border-2 border-secondary-600 w-full rounded-xl p-3 gap-2 justify-start items-center flex-wrap">
						<legend className="px-2 text-secondary-600">
							Added Collaborators:
						</legend>
						{noteAddedCollaborators.map((collaborator, id) => (
							<ColCard
								key={id}
								isAccepted={
									collaborator.isAccepted ? true : false
								}
								isViewable={true}
								name={collaborator.name}
								email={collaborator.collaborator}
								permissions={collaborator.permissions}
							></ColCard>
						))}
					</fieldset>
				)}
			</div>
		</div>
	);
};

export default ViewModal;
