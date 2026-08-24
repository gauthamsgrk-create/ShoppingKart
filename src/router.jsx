import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Cart from "./pages/cart";
import Login from "./pages/login";
import Product from "./pages/product";
import Register from "./pages/register";
import App from "./App";
import Home from "./pages/home";
import ProtectedRouter from "./components/ProtectedRouter";
import Payment from "./pages/payment";
import OrderPlaced from "./pages/order";





const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <Home /> },
      { path: "cart", element: <Cart /> },
      { path: "login", element: <Login /> },
      { path: "payment", element: <Payment /> },
      { path: "order", element: <OrderPlaced/> },
      {
        path: "product",
        element: (
          <ProtectedRouter>
            <Product />
          </ProtectedRouter>
        ),
      },
      { path: "register", element: <Register /> },
    ],
  },
]);

export default router;