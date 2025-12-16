import heroImage2 from "../assets/tax 2.webp";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <>
      <main>
        <section
          className="relative h-screen bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${heroImage2})` }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="relative z-10 text-center text-white px-6">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Smart Digital Tax Collection
            </h1>
            <p className="text-lg text-white md:text-xl max-w-2xl mx-auto">
              Calculate, manage, and collect property taxes seamlessly with Task
              Desk.
            </p>

            <div className="mt-20 w-full ">
              <Link
                to={"/dashboard"}
                className="bg-primary w-full p-3 rounded-xl m-4"
              >
                Get started
              </Link>
            </div>
          </div>
          <div></div>
        </section>
      </main>
    </>
  );
};

export default LandingPage;
