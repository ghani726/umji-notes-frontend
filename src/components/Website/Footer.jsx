import { Link } from "react-router";

// import logo from "../../assets/logo.png";
import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white w-full p-12 px-4 sm:px-12 lg:px-32 xl:px-50">
      <section className="flex flex-col sm:flex-row items-center justify-between gap-8 lg:gap-24 lg:pr-16 w-full">
        <div className="flex flex-col items-center sm:items-start gap-4">
          <div className="flex items-center gap-2">
            {/* <div className="shadow-[0_0_10px_rgba(0,0,0,0.3)] rounded-xl overflow-hidden">
              <img src={logo} className="h-12 w-12" alt="UMJI EMS Logo" />
            </div> */}
            <h4 className="text-xl font-bold ">UMJI Notes</h4>
          </div>
          <p className="text-secondary-700 w-full items-center sm:items-start">
            The simple note taking app.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center sm:justify-around sm:items-start w-full gap-4">
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-lg font-bold ">Navigation</h4>
            <div className="flex flex-col items-center sm:items-start">
              <Link to={"/"} className="cursor-pointer text-secondary-700">
                Home
              </Link>
              <Link to={"/about"} className="cursor-pointer text-secondary-700">
                About
              </Link>
              <Link
                to={"/contact"}
                className="cursor-pointer text-secondary-700"
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-lg font-bold ">App</h4>
            <div className="flex flex-col items-center sm:items-start">
              <Link
                to={"/register"}
                className="cursor-pointer text-secondary-700"
              >
                Login
              </Link>
              <Link to={"/login"} className="cursor-pointer text-secondary-700">
                Register
              </Link>
            </div>
          </div>
        </div>
      </section>
      <hr className="my-8 bg-secondary-700 text-secondary-700 border-none h-0.5 rounded-4xl" />
      <section className="flex justify-between items-center flex-col sm:flex-row gap-3">
        <div>© 2026 UMJI Notes. All rights reserved.</div>
        <div className="flex gap-3">
          <FaGithub
            className="text-2xl cursor-pointer"
            onClick={() => {
              window.open("https://github.com/ghani726/");
            }}
          />
          <FaInstagram
            className="text-2xl cursor-pointer"
            onClick={() => {
              window.open("https://www.instagram.com/ghani726x");
            }}
          />
          <FaFacebook
            className="text-2xl cursor-pointer"
            onClick={() => {
              window.open("https://www.facebook.com/ghani726");
            }}
          />
        </div>
      </section>
    </footer>
  );
};

export default Footer;
