import { useEffect } from "react";
import NoRequests from "../../components/App/Requests/NoRequests";
import RequestsDisplay from "../../components/App/Requests/RequestsDisplay";
import useNotes from "../../hooks/Notes";

const Requests = ({ GetData }) => {
	const { requests } = useNotes();
	// Get the data again when the page is loaded
	useEffect(() => {
		GetData();
	}, []); //eslint-disable-line

	return (
		<>
			{requests.length > 0 ? (
				<RequestsDisplay GetData={GetData}></RequestsDisplay>
			) : (
				<NoRequests></NoRequests>
			)}
		</>
	);
};

export default Requests;
