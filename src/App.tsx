import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { Home } from "./pages/Home";
import { Concepts } from "./pages/Concepts";
import { About } from "./pages/About";
import { ContactsUs } from "./pages/ContactsUs";
import { Navagation } from "./components/Navagation/Navagation";
import { NotFound } from "./pages/NotFound";
import { ContactText } from "./components/ContactUs/ContactText";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navagation />
        <Routes>
          <Route index element={<Home />} />
          <Route path="/concepts" element={<Concepts />} />
          <Route path="/about" element={<About />} />
          <Route path="/contactsUs" element={<ContactsUs />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ContactText />
    </>
  );
}

export default App;
