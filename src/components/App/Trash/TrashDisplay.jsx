import Card from "./Card";

const TrashDisplay = ({
	deletedNotes,
	setShowViewModal,
	GetData,
	setShowDeleteModal,
	searchValue,
}) => {
	return (
		<div className="w-full animate-fade-in h-auto columns-2 sm:columns-[230px] space-y-2 sm:space-y-4 gap-2 sm:gap-4">
			{searchValue
				? deletedNotes &&
					deletedNotes.length > 0 &&
					deletedNotes.map((sn) => {
						if (
							sn.title
								.toLowerCase()
								.includes(searchValue.toLowerCase()) ||
							sn.description
								.toLowerCase()
								.includes(searchValue.toLowerCase())
						) {
							return (
								<Card
									key={sn._id}
									title={sn.title}
									description={sn.description}
									color={sn.color}
									id={sn._id}
									permissions={sn.permissions}
									setShowViewModal={setShowViewModal}
									isDeleted={true}
									deletedAt={sn.deletedAt}
									GetData={GetData}
									setShowDeleteModal={setShowDeleteModal}
								></Card>
							);
						}
					})
				: deletedNotes &&
					deletedNotes.length > 0 &&
					deletedNotes.map((sn) => {
						return (
							<Card
								key={sn._id}
								title={sn.title}
								description={sn.description}
								color={sn.color}
								id={sn._id}
								permissions={sn.permissions}
								setShowViewModal={setShowViewModal}
								isDeleted={true}
								deletedAt={sn.deletedAt}
								GetData={GetData}
								setShowDeleteModal={setShowDeleteModal}
							></Card>
						);
					})}
		</div>
	);
};

export default TrashDisplay;
