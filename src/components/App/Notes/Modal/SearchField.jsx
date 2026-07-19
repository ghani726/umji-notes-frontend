import ColSearchCard from "./ColSearchCard";

const SearchField = ({
	colFound,
	setAddedCollaborators,
}) => {
	return (
		<fieldset className="flex animate-fade-in flex-col justify-center items-center w-full border-2 p-2 border-secondary-600 rounded-xl  gap-2">
			<legend className="px-2 text-secondary-600">Searched:</legend>
			<ColSearchCard
				name={colFound.fullName}
				email={colFound.email}
				setAddedCollaborators={setAddedCollaborators}
			></ColSearchCard>
		</fieldset>
	);
};

export default SearchField;
