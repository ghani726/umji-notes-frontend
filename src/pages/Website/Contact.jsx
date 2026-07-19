const Contact = () => {
  return (
    <div className="w-full flex flex-col min-h-[calc(100dvh-514px-3.5rem)] sm:min-h-[calc(100dvh-298px-3.5rem)] ">
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Github
        </h2>
        <a
          href="https://github.com/ghani726"
          target="_blank"
          className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center"
        >
          @ghani726
        </a>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Mail
        </h2>
        <a
          href="mailto:ghani726@outlook.com"
          target="_blank"
          className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center"
        >
          ghani726@outlook.com
        </a>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Instagram
        </h2>
        <a
          href="https://www.instagram.com/ghani726x"
          target="_blank"
          className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center"
        >
          @ghani726x
        </a>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6 border-b-secondary-300 border-b">
        <h2 className="text-primary-700 lg:text-6xl duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Facebook
        </h2>
        <a
          href="ttps://www.facebook.com/ghani726"
          target="_blank"
          className="text-secondary-700 duration-300 ease-in-out animate-fade-in max-w-200 text-center"
        >
          @ghani726
        </a>
      </section>
      <section className="flex flex-col justify-center items-center duration-300 animate-fade-in p-8 lg:p-24 md:p-16 lg:px-32 md:px-24 sm:px-16 gap-6">
        <h2 className="text-primary-700 lg:text-6xl w-full text-center p-4 duration-300 ease-in-out animate-fade-in md:text-5xl sm:text-4xl text-3xl font-bold">
          Thanks for visiting my app.
        </h2>
      </section>
    </div>
  );
};

export default Contact;
