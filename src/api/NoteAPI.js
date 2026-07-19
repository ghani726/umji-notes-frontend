// Check If Collaborator exists
import axios from "axios";
import config from "../config/config";

export const CheckIfColExists = async (collaboratorEmail, accessToken) => {
  const res = await axios.post(
    `${config.server}api/notes/check-user`,
    { col: collaboratorEmail, token: accessToken },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};

export const CreateNote = async (
  title,
  description,
  selectedColor,
  addedCollaborators,
  accessToken,
) => {
  const res = await axios.post(
    `${config.server}api/notes/`,
    {
      title: title,
      description: description,
      color: selectedColor,
      collaborators: addedCollaborators,
      token: accessToken,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const ColRequest = async (
  noteID,
  accessToken,
  isAccepted,
  isRejected,
) => {
  const res = await axios.post(
    `${config.server}api/notes/collaborators`,
    {
      noteID: noteID,
      token: accessToken,
      isAccepted: isAccepted,
      isRejected: isRejected,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const EditNote = async (
  noteID,
  accessToken,
  title,
  description,
  selectedColor,
  addedCollaborators,
  permissions,
) => {
  const res = await axios.patch(
    `${config.server}api/notes/`,
    {
      noteID: noteID,
      token: accessToken,
      title: title,
      description: description,
      color: selectedColor,
      collaborators:
        addedCollaborators && addedCollaborators.length > 0
          ? addedCollaborators
          : null,
      permissions: permissions ? permissions : null,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const DeleteNote = async (noteID, accessToken) => {
  const res = await axios.delete(
    `${config.server}api/notes/`,
    {
      // noteID: noteID,
      // token: accessToken,
      // headers: {
      // 	Authorization: `Bearer ${accessToken} ${noteID}`
      // }
      data: {
        noteID: noteID,
        token: accessToken,
      },
      // permissions: permissions ? permissions : null,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const PermanentlyDeleteNote = async (noteID, accessToken) => {
  const res = await axios.delete(
    `${config.server}api/notes/permanent`,
    {
      // noteID: noteID,
      // token: accessToken,
      // headers: {
      // 	Authorization: `Bearer ${accessToken} ${noteID}`
      // }
      data: {
        noteID: noteID,
        token: accessToken,
      },
      // permissions: permissions ? permissions : null,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const RestoreDeletedNote = async (noteID, accessToken) => {
  const res = await axios.post(
    `${config.server}api/notes/restore`,
    {
      // noteID: noteID,
      // token: accessToken,
      // headers: {
      // 	Authorization: `Bearer ${accessToken} ${noteID}`
      // }

      noteID: noteID,
      token: accessToken,

      // permissions: permissions ? permissions : null,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const GetNotes = async (accessToken) => {
  const res = await axios.get(
    `${config.server}api/notes/`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );

  return res.data;
};
