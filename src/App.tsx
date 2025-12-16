import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Calculator from "./pages/Calculator";
import Receipt from "./pages/Receipt";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" reverseOrder={false} />
        <Routes>
          <Route element={<Home />} path="/">
            <Route element={<LandingPage />} path="/" index />
            <Route element={<Dashboard />} path="/dashboard" />
            <Route element={<Receipt />} path="/receipt" />
            <Route element={<Calculator />} path="/calculate" />
          </Route>

          <Route element={<Login />} path="/login" />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
