import { Route, Routes } from "react-router";
import Header from "../../components/Website/Header";
import Footer from "../../components/Website/Footer";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact"

const Website = () => {
  return (
    <>
      <Header></Header>

      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="about" element={<About></About>}></Route>
        <Route path="contact" element={<Contact></Contact>}></Route>
        <Route path="*" element={<Error></Error>}></Route>
      </Routes>
      <Footer></Footer>
    </>
  );
};

export default Website;
