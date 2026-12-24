import App from "../src/App";
import ErrorPage from "../src/components/ErrorPage.jsx";

const routes = [{ path: "/", element: <App />, errorElement: <ErrorPage /> }];

export default routes;
