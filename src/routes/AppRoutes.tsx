import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Define a route config array
const routeConfig = [
  { path: "/about", component: lazy(() => import("@/pages/About")) },
  {
    path: "/sale",
    component: lazy(() => import("@/components/countdaownContainer")),
  },
];

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/about" replace />} />

      {routeConfig.map(({ path, component: Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
    </Routes>
  );
};

export default AppRoutes;
