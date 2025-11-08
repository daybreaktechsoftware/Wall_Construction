import { Award, Clock, Shield, Users } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Licensed & Certified",
    description: "Fully licensed and insured with industry certifications",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Over 32 years of production experience",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Projects completed on schedule and within budget",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "Comprehensive warranty on all our work",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Building Excellence Since 2009
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Wall Construction was established by Nigel Loff in 2009. With
              project and business management studies and a solid understanding
              in scope of works and project feasibilities, the company grew and
              continued to gain over 32 years of production experience in the
              construction and build-related industry.
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-600 p-6 my-8 rounded-r-lg">
              <p className="text-gray-700 italic leading-relaxed text-lg">
                "Throughout my life in construction, I've experienced the
                challenges and pressures that come with strict timelines. But
                I've also shared in the incredible satisfaction of seeing
                clients delighted with the final result. I understand what it
                means to go above and beyond to deliver excellence. My
                commitment is to not just meet expectations, but to exceed them
                at every turn."
              </p>
              <p className="text-blue-600 font-bold mt-4">
                — Nigel Loff, Founder
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Construction work"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Building site"
                className="rounded-xl shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Team working"
                className="rounded-xl shadow-lg w-full h-64 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Construction planning"
                className="rounded-xl shadow-lg w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
