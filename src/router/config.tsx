
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Treinamento10KInstagram from "../pages/treinamento-10k-instagram/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/treinamento-10k-instagram",
    element: <Treinamento10KInstagram />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
