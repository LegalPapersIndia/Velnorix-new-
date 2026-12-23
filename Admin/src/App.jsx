import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { StatsProvider } from "./context/StatsContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import Jobs from "./pages/Jobs";
import Applications from "./pages/Applications";
import Enquiries from "./pages/Enquiries";
import Orders from "./pages/Orders";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StatsProvider>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/products" element={<Products />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="/enquiries" element={<Enquiries />} />
              <Route path="/orders" element={<Orders />} />
              {/* Aage ke phases ke routes yahan judenge */}
            </Route>
          </Routes>
        </StatsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
