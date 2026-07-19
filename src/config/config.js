if (!import.meta.env.VITE_BackendURL) {
  throw new Error("Server URL does not exist in .env");
}

const config = {
  server: import.meta.env.VITE_BackendURL,
};

export default config;
