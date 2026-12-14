// import RegisterForm from "./component/RegisterForm.jsx";

import Header from "./routing/Header";
import "./index.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StudentDetails } from "./routing/DynamicRouting";
function App() {
 
  return  (
    <>
      {/* <RegisterForm/> */}
      <Header/>

      <BrowserRouter>
        <Routes>
          <Route path="/student/:id" element={<StudentDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
