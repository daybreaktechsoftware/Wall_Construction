import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="pt-36 pb-24 bg-gradient-to-br from-blue-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div className="space-y-6 text-center md:text-left md:items-start flex flex-col items-center md:block">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Building Your <span className="text-blue-600">Dream Spaces</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl">
              Expert interior construction services for residential and
              commercial projects. From design to completion, we bring your
              vision to life with precision and excellence.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-medium flex items-center gap-2 shadow-lg">
                Get Free Quote
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-arrow-right"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>

              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-all font-medium">
                View Projects
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-10 max-w-xl">
              <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-600">60+</div>
                <div className="text-gray-600 mt-2 text-sm">
                  Projects Completed
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-600">40+</div>
                <div className="text-gray-600 mt-2 text-sm">
                  Years Experience
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-600">98%</div>
                <div className="text-gray-600 mt-2 text-sm">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-600 rounded-3xl transform rotate-3"></div>
            <img
              src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Construction Project"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
