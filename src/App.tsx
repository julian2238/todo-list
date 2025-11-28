import { Routes } from "react-router";
import { Login, Register, Todo } from "./pages";
import { Route } from "react-router";
import PrivateRoutes from "./routes/PrivateRoutes";

const App = () => {

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/todo" element={<PrivateRoutes><Todo /></PrivateRoutes>} />
    </Routes>
  );
};

export default App;