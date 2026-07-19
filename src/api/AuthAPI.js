import axios from "axios";
import config from "../config/config";

// Login API
export const Login = async (data) => {
  const res = await axios.post(`${config.server}api/auth/login`, data, {
    withCredentials: true, // <--- THIS IS REQUIRED
  });
  return res.data;
};
export const EditAccount = async (data, accessToken) => {
  const res = await axios.patch(
    `${config.server}api/auth/account/`,
    { ...data, token: accessToken },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const DeleteAccount = async (password, accessToken) => {
  const res = await axios.delete(
    `${config.server}api/auth/account/`,
    {
      data: { password: password, token: accessToken },
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};

// Automatic login using refreshToken
export const AutoLogin = async (accessToken) => {
  const res = await axios.post(
    `${config.server}api/auth/login/auto`,
    {
      token: accessToken,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};

// Regsiter API
export const Register = async (data) => {
  const res = await axios.post(`${config.server}api/auth/register`, data, {
    withCredentials: true, // <--- THIS IS REQUIRED
  });

  return res.data;
};

// Refresh the Access token
export const RefreshToken = async () => {
  const res = await axios.post(
    `${config.server}api/auth/refresh-token`,
    {},
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};

// Logout API

export const Logout = async (accessToken) => {
  const res = await axios.post(
    `${config.server}api/auth/logout`,
    {
      token: accessToken,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const LogoutFromSpecificDevice = async (deviceID, accessToken) => {
  const res = await axios.post(
    `${config.server}api/auth/logout/specific`,
    {
      deviceID: deviceID,
      token: accessToken,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
export const LogoutAll = async (accessToken) => {
  const res = await axios.post(
    `${config.server}api/auth/logout/all`,
    {
      token: accessToken,
    },
    {
      withCredentials: true, // <--- THIS IS REQUIRED
    },
  );
  return res.data;
};
