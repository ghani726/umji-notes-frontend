const About = () => {
  return (
    <div className="w-full flex flex-col min-h-[calc(100dvh-514px-3.5rem)] sm:min-h-[calc(100dvh-298px-3.5rem)]">
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          About this app:
        </h2>
        <p className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center">
          The all-in-one simple notes taking app allowing you to collaborate and
          acces notes on the go from any where.b This is my first Full-Stack
          project made in MERN Stack.
        </p>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          About Me:
        </h2>
        <p className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center">
          Hey! I am{" "}
          <strong className="text-black">Muhammad Ghani Ul Hassan</strong>. A{" "}
          <strong className="text-black">College student</strong> and a{" "}
          <strong className="text-black">Full-Stack (MERN) Developer.</strong>
          It is my first full stack project. I tried my best to do it. If any
          erros were found, report them on{" "}
          <strong className="text-black">
            <a href="mailto:ghani726@outlook.com" target="_blank">
              ghani726@outlook.com
            </a>
          </strong>
          <div className=""></div>
        </p>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6">
        <h2 className="text-primary-700 lg:text-6xl w-full text-center p-4 duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Thanks for visiting my app.
        </h2>
      </section>
    </div>
  );
};

export default About;
