import App from "../src/App";
import Cart from "../src/components/Cart.jsx";
import ErrorPage from "../src/components/ErrorPage.jsx";
import Shop from "../src/components/Shop.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "shop", element: <Shop /> },
      { path: "cart", element: <Cart /> },
    ],
  },
];

export default routes;
