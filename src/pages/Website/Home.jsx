import { UsersRound, Palette, Trash2 } from "lucide-react";
import { BiDevices } from "react-icons/bi";
import { Link } from "react-router";

const Home = () => {
  return (
    <main className="flex flex-col">
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <div className="flex flex-col justify-center items-center duration-300 animate-fade-in">
          <h2 className="lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
            Manage Your Notes
          </h2>
          <h2 className="lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold text-primary-700 text-center">
            Efficiently & Seamlessly
          </h2>
        </div>
        <p className="text-secondary-700   duration-300 ease-in-out animate-fade-in max-w-200 text-left xs:text-center">
          The all-in-one simple notes taking app allowing you to collaborate and
          acces notes on the go from any where.
        </p>
        <div className="flex justify-between  duration-300 ease-in-out animate-fade-in sm:justify-start items-center gap-4">
          <Link
            to="/register"
            className=" py-2 sm:py-4 px-4 sm:px-8 bg-primary-700 rounded-xl font-semibold text-white"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className=" py-2 sm:py-4 px-4 sm:px-8 bg-primary-200 rounded-xl font-semibold text-primary-700 "
          >
            Login
          </Link>
        </div>
      </section>
      <section className="flex flex-col  duration-300 ease-in-out animate-fade-in justify-center items-center p-8 md:p-12 lg:px-32 md:px-24 sm:px-16 gap-4">
        <h4 className="text-lg text-primary-700  duration-300 ease-in-out animate-fade-in font-semibold">
          Our Features
        </h4>
        <h3 className="lg:text-4xl md:text-5xl sm:text-4xl  duration-300 ease-in-out animate-fade-in text-3xl text-center font-bold">
          A better way to manage your notes.
        </h3>
        <p className="text-secondary-700  max-w-125  duration-300 ease-in-out animate-fade-in text-left xs:text-center">
          Everything you need to manage your notes, all in one place.
        </p>
        <section className="grid  duration-300 ease-in-out animate-fade-in grid-cols-[repeat(auto-fit,minmax(max(300px,calc(50%-1rem)),1fr))] gap-4">
          <div className="feature  duration-300 ease-in-out animate-fade-in flex justify-between items-center bg-white p-4 rounded-2xl gap-4">
            <div className="icon  duration-300 ease-in-out animate-fade-in flex justify-center items-center bg-primary-600 p-2 text-white rounded-xl">
              <UsersRound></UsersRound>
            </div>
            <div className="flex  duration-300 ease-in-out animate-fade-in flex-col">
              <h4 className=" duration-300 ease-in-out animate-fade-in font-semibold">
                Collaboration
              </h4>
              <p className="text-secondary-700   duration-300 ease-in-out animate-fade-in max-w-200 text-left">
                Share notes with family, friends and collegues with ease.
              </p>
            </div>
          </div>
          <div className="feature  duration-300 ease-in-out animate-fade-in flex justify-between items-center bg-white p-4 rounded-2xl gap-4">
            <div className="icon  duration-300 ease-in-out animate-fade-in flex justify-center items-center bg-primary-600 p-2 text-white rounded-xl">
              <Palette></Palette>
            </div>
            <div className="flex  duration-300 ease-in-out animate-fade-in flex-col">
              <h4 className="font-semibold duration-300 ease-in-out animate-fade-in ">
                Custom Backgrounds
              </h4>
              <p className="text-secondary-700 duration-300 ease-in-out animate-fade-in   max-w-200 text-left">
                We allow you to chose custom background color for each note.
              </p>
            </div>
          </div>
          <div className="feature  duration-300 ease-in-out animate-fade-in flex justify-between items-center bg-white p-4 rounded-2xl gap-4">
            <div className="icon  duration-300 ease-in-out animate-fade-in flex justify-center items-center bg-primary-600 p-2 text-white rounded-xl">
              <Trash2></Trash2>
            </div>
            <div className="flex  duration-300 ease-in-out animate-fade-in flex-col">
              <h4 className="font-semibold duration-300 ease-in-out animate-fade-in ">
                Soft delete
              </h4>
              <p className="text-secondary-700 duration-300 ease-in-out animate-fade-in   max-w-200 text-left">
                Your deleted notes go to trash folder, allowing you to restore
                them within 7 days.
              </p>
            </div>
          </div>
          <div className="feature flex  duration-300 ease-in-out animate-fade-in justify-between items-center bg-white p-4 rounded-2xl gap-4">
            <div className="icon flex  duration-300 ease-in-out animate-fade-in justify-center items-center bg-primary-600 p-2 text-white rounded-xl">
              <BiDevices size={24}></BiDevices>
            </div>
            <div className="flex flex-col duration-300 ease-in-out animate-fade-in ">
              <h4 className="font-semibold duration-300 ease-in-out animate-fade-in ">
                Access anywhere
              </h4>
              <p className="text-secondary-700   duration-300 ease-in-out animate-fade-in max-w-200 text-left">
                Your notes are safely stored online, allowing you to access them
                from anywhere.
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Home;
