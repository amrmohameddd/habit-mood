import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getProfile } from "./store/slices";
import "./App.css";

// Components
import Navbar from "./components/NavbarComponents/Navbar/Navbar";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/FooterComponents/Footer/Footer";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      dispatch(getProfile());
    }
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container-fluid min-vh-100">
        <AppRoutes />
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
