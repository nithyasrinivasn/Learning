import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { AuthProvider } from "@descope/react-sdk";

import App from "./App";
import { store } from "./app/store";

const DESCOPE_PROJECT_ID = "P37CukWZho76r4HDoyYZEvLeyLv2";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <AuthProvider projectId={DESCOPE_PROJECT_ID}>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </AuthProvider>
  </React.StrictMode>
);