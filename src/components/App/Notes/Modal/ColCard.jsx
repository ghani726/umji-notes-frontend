import { Trash2 } from "lucide-react";

const ColCard = ({
	index = null,
	name,
	email,
	permissions,
	isViewable = false,
	isAccepted = false,
	setAddedCollaborators = null,
}) => {
	// setPermissionsHere("Editor")
	return (
		<div
			className={`flex shadow-[0_0_10px_rgba(0,0,0,0.3)] animate-fade-in justify-between p-2 items-center bg-secondary-100 dark:bg-secondary-900 rounded-2xl w-full `}
		>
			<div className="flex flex-col justify-between items-center">
				<h3 className="text-start w-full px-2 text-lg font-medium">
					{name}
				</h3>
				<p className="text-start w-full px-2 text-sm text-gray-800 dark:text-gray-300">
					{email}
				</p>
			</div>
			<div className="flex flex-col ms:flex-row justify-between items-center gap-2">
				<div
					title={`${isAccepted ? "User has accepted the share request" : "The share request is pending."}`}
					className={`flex   cursor-not-allowed rounded-xl p-2 ${isAccepted ? "text-green-600 bg-green-100 dark:bg-green-900/50" : "text-primary-700 bg-primary-100 dark:bg-primary-950/50 dark:text-primary-500"} justify-between items-center font-medium`}
				>
					{isAccepted ? "Accepted" : "Pending"}
				</div>
				{isViewable ? (
					<div className="border-none cursor-pointer outline-none p-2.5 rounded-xl bg-white dark:bg-secondary-800 text-gray-800 dark:text-gray-300">
						{permissions}
					</div>
				) : (
					<>
						<select
							title="Change permissions"
							onChange={(e) => {
								setAddedCollaborators((prev) => {
									const newCollaborators = [...prev];
									newCollaborators[index].permissions =
										e.target.value;
									return newCollaborators;
								});
							}}
							defaultValue={permissions}
							className="border-none cursor-pointer outline-none p-2.5 rounded-xl bg-white dark:bg-secondary-800 text-gray-800 dark:text-gray-300"
						>
							<option value="Viewer">Viewer</option>
							<option value="Editor">Editor</option>
						</select>
						<div
							title="Remove Collaborator"
							onClick={() => {
								setAddedCollaborators((prev) => {
									const newCollaborators = [...prev];
									newCollaborators.splice(index, 1);
									return newCollaborators;
								});
							}}
							className="flex justify-center w-full ms:w-auto item cursor-pointer active:scale-95 duration-300   ease-in-out rounded-xl p-2 text-red-500 bg-red-100 dark:bg-red-900/50 items-center font-semibold"
						>
							<Trash2 size={20} strokeWidth={2.5}></Trash2>
						</div>
					</>
				)}
			</div>
		</div>
	);
};

export default ColCard;
