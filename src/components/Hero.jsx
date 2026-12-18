import { profile } from "../data";

function Hero() {
  return (
    <section id="about" className="bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-12 md:col-span-7">
          <p className="text-blue-600 font-semibold mb-2">Hi, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {profile.name}
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-600 mb-6">
            {profile.role}
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">{profile.intro}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 flex justify-center order-first md:order-last">
          <img
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            className="w-48 h-48 md:w-72 md:h-72 rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
