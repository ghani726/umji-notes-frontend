import { Plus } from "lucide-react";
import { useState } from "react";

const ColCard = ({ name, email, setAddedCollaborators }) => {
	const [permissions, setPermissions] = useState("Viewer");

	return (
		<div className="flex shadow-[0_0_10px_rgba(0,0,0,0.3)] animate-fade-in justify-between p-2 items-center bg-secondary-100 dark:bg-secondary-900 rounded-2xl w-full">
			<div className="flex flex-col justify-between items-center">
				<h3 className="text-start w-full px-2 text-lg font-medium">
					{name}
				</h3>
				<p className="text-start w-full px-2 text-sm text-gray-800 dark:text-gray-300">
					{email}
				</p>
			</div>
			<div className="flex flex-col sm:flex-row justify-between items-center gap-2">
				<select
					onChange={(e) => {
						setPermissions(e.target.value);
					}}
					className="border-none cursor-pointer outline-none p-2.5 rounded-xl bg-white  dark:bg-secondary-800 dark:text-gray-300"
				>
					<option value="Viewer">Viewer</option>
					<option value="Editor">Editor</option>
				</select>
				<div
					onClick={() => {
						setAddedCollaborators((prev) => {
							const copy = prev ? [...prev]: [];

							const isCopy = copy.filter(
								(e) => e.email === email,
							)[0];

							if (!isCopy) {
								copy.push({
									name,
									collaborator: email,
									permissions,
								});
							}
							return copy;
						});
					}}
					className="flex w-full justify-center sm:w-fit sm:justify-between cursor-pointer active:scale-95 duration-300 ease-in-out rounded-xl p-2 text-white bg-primary-700 items-center font-semibold"
				>
					Add <Plus size={20} strokeWidth={2.5}></Plus>
				</div>
			</div>
		</div>
	);
};

export default ColCard;
