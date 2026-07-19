import { Routes, Route } from "react-router";
import Header from "../../components/App/Navigation/Header";
import Sidebar from "../../components/App/Navigation/Sidebar";
import Error from "../Error";
import { useEffect, useState } from "react";
import Navbar from "../../components/App/Navigation/Navbar";
import { RefreshToken } from "../../api/AuthAPI";
import useAuth from "../../hooks/Auth";
import Notes from "./Notes";
import toast from "react-hot-toast";
import { GetNotes } from "../../api/NoteAPI";
import useNotes from "../../hooks/Notes";
import Requests from "./Requests";
import Shared from "./Shared";
import Trash from "./Trash";
import Account from "./Account";
const App = () => {
  const [hide, setHide] = useState(false);

  const { accessToken, setAccessToken, isLoggedIn } = useAuth();

  // Refresh the access token
  useEffect(() => {
    const refresh = async () => {
      if (isLoggedIn) {
        try {
          const res = await RefreshToken();
          setAccessToken(res.token);
        } catch (error) {
          console.log(error); //eslint-disable-line
        }
      }
    };

    refresh();

    const intervalID = setInterval(refresh, 9 * 60 * 1000);
    return () => clearInterval(intervalID);
  }, []); //eslint-disable-line

  const { setNotes, setSharedNotes, setRequests, setDeletedNotes } = useNotes();

  const GetData = async () => {
    try {
      const res = await GetNotes(accessToken);
      if (res.message === "Note fetched successfully") {
        setNotes(res.notes);
        setSharedNotes(res.sharedNotes);
        setDeletedNotes(res.deletedNotes);
        setRequests(res.requests);
      }
    } catch (error) {
      if (Array.isArray(error.response.data.errors)) {
        error.response.data.errors.map((e) => toast.error(e.msg));
      } else if (error.response) {
        if (
          error.response.data.message ===
          "Token is not valid | Error: jwt expired"
        ) {
          location.reload();
          return toast.error("Session expired, please refresh the page");
        }
        return toast.error(error.response.data.message);
      } else {
        return toast.error(error.message);
      }
    }
  };

  useEffect(() => {
    GetData();
  }, []); //eslint-disable-line
  return (
    <>
      <Header hide={hide} setHide={setHide} GetData={GetData}></Header>
      <main
        className={`flex flex-col md:flex-row w-full h-[calc(100dvh-3.5rem)] overflow-hidden bg-secondary-100`}
      >
        <Sidebar hide={hide} setHide={setHide}></Sidebar>

        <section
          className={`custom-scroll relative flex flex-col gap-4 p-4 sm:p-6 h-[calc(100dvh-7.5rem)] md:h-[calc(100dvh-3.5rem)] overflow-y-auto w-full`}
        >
          <Routes>
            <Route path="" element={<Notes GetData={GetData}></Notes>}></Route>
            <Route
              path="/requests/"
              element={<Requests GetData={GetData}></Requests>}
            ></Route>
            <Route
              path="/shared-notes/"
              element={<Shared GetData={GetData}></Shared>}
            ></Route>
            <Route
              path="/trash/"
              element={<Trash GetData={GetData}></Trash>}
            ></Route>
            <Route
              path="/account/"
              element={<Account GetData={GetData}></Account>}
            ></Route>
            <Route path="*" element={<Error></Error>}></Route>
          </Routes>
        </section>
        <Navbar></Navbar>
      </main>
    </>
  );
};

export default App;
