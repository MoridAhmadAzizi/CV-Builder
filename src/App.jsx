import { BrowserRouter } from "react-router"
import MyRoutes from "./features/routes/MyRoutes"
import '@fortawesome/fontawesome-free/css/all.min.css';
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <MyRoutes />
    </BrowserRouter>
  )
}

export default App
