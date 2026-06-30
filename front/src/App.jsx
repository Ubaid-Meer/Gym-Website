import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import Workout from "./pages/Workout";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Navbar from "./components/Navbar";
import AddUser from "./pages/AddUser";
import AllUsers from "./pages/AllUsers";
import UploadVideo from "./pages/UploadVideo";
import AdminRoute from "./pages/AdminRoutes";
import AllVisitor from "./pages/AllVisitor";

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/workout" element={<Workout />} />

          {/* Admin Routes */}
          <Route
            path="/add-user"
            element={
              <AdminRoute>
                <AddUser />
              </AdminRoute>
            }
          />

          <Route
            path="/all-users"
            element={
              <AdminRoute>
                <AllUsers />
              </AdminRoute>
            }
          />

          <Route
            path="/all-visitor"
            element={
              <AdminRoute>
                <AllVisitor />
              </AdminRoute>
            }
          />

          <Route
            path="/upload"
            element={
              <AdminRoute>
                <UploadVideo />
              </AdminRoute>
            }
          />

          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose="3000"
        hideProgressBar="false"
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
        toastStyle={{
          background: "#111827",
          color: "#facc15",
          border: "1px solid #facc15",
        }}
        progressStyle={{
          background: "#facc15",
        }}
      />
    </>
  );
}

export default App;
