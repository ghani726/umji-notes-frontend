import useNotes from "../../../hooks/Notes";
import Card from "./Card";
const RequestsDisplay = ({ GetData }) => {
  const { requests } = useNotes();

  return (
    <div className="w-full h-auto columns-2 sm:columns-[230px] space-y-2 sm:space-y-4 gap-2 sm:gap-4">
      {requests.map((req) => {
        return (
          <Card
            key={req._id}
            title={req.notesTitle}
            fullName={req.sharedBy.fullName}
            email={req.sharedBy.email}
            permission={req.permissions}
            noteID={req.noteID}
            GetData={GetData}
          ></Card>
        );
      })}
    </div>
  );
};

export default RequestsDisplay;
