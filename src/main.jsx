import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";

import ThemeProvider from "./ThemeProvider";

import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <ThemeProvider>
        <RouterProvider router={router} />
    </ThemeProvider>
);