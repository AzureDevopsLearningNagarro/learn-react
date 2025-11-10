import { BrowserRouter as Router } from "react-router-dom";
import { Suspense } from "react";
//import SideNav from "./components/SideNav";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Router>
      <div className="flex">
        {/* <SideNav /> */}
        <div className="flex-1">
          {/* Suspense fallback shows while page loads */}
          <Suspense fallback={<div className="p-4 text-xl">Loading...</div>}>
            <AppRoutes />
          </Suspense>
        </div>
      </div>
    </Router>
  );
}

export default App;
