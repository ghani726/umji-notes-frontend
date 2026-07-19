import ColCard from "./ColCard";

const AddedColField = ({ addedCollaborators, setAddedCollaborators }) => {
	return (
		<fieldset className="flex border-2 border-secondary-600 w-full rounded-xl p-3 gap-2 justify-start items-center flex-wrap">
			<legend className="px-2 text-secondary-600">Added:</legend>
			{addedCollaborators.map((collaborator, id) => (
				<ColCard
					key={id}
					index={id}
					name={collaborator.name}
					email={collaborator.collaborator}
					permissions={collaborator.permissions}
					isAccepted={collaborator.isAccepted ? true : false}
					setAddedCollaborators={setAddedCollaborators}
				></ColCard>
			))}
		</fieldset>
	);
};

export default AddedColField;
