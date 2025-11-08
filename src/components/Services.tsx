import { Ruler, Hammer, Home, Droplet, Zap, Calendar, Check } from 'lucide-react';

const services = [
  {
    icon: Ruler,
    title: 'Design',
    gradient: 'from-blue-500 to-cyan-500',
    bgPattern: 'bg-gradient-to-br from-blue-50 to-cyan-50',
    items: [
      'Drawing Packages',
      'Design Concept',
      'Consultation',
      'Concept to Reality'
    ]
  },
  {
    icon: Hammer,
    title: 'Building',
    gradient: 'from-orange-500 to-red-500',
    bgPattern: 'bg-gradient-to-br from-orange-50 to-red-50',
    items: [
      'Drywall Partitioning',
      'Brick Laying',
      'Plaster',
      'Tiling',
      'Ceilings'
    ]
  },
  {
    icon: Home,
    title: 'Roofing',
    gradient: 'from-green-500 to-teal-500',
    bgPattern: 'bg-gradient-to-br from-green-50 to-teal-50',
    items: [
      'Roof-Leak Repairs',
      'Roofing Trusses',
      'Roof Tiles and Sheetmetal',
      'Waterproofing',
      'Roof Painting'
    ]
  },
  {
    icon: Droplet,
    title: 'Plumbing',
    gradient: 'from-blue-600 to-indigo-600',
    bgPattern: 'bg-gradient-to-br from-blue-50 to-indigo-50',
    items: [
      'Repairs',
      'New Installations',
      'Geysers',
      'Leak Detections',
      'Certificate of Compliance (COC\'s)'
    ]
  },
  {
    icon: Zap,
    title: 'Electrical',
    gradient: 'from-yellow-500 to-orange-500',
    bgPattern: 'bg-gradient-to-br from-yellow-50 to-orange-50',
    items: [
      'Electrical Repairs',
      'New Installations'
    ]
  },
  {
    icon: Calendar,
    title: 'Programming',
    gradient: 'from-violet-500 to-purple-500',
    bgPattern: 'bg-gradient-to-br from-violet-50 to-purple-50',
    items: [
      'Timeline Programming',
      'Project Planning',
      'Goal Management'
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              WHAT WE DO
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to meet your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

              <div className="relative p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <service.icon className="text-white" size={32} />
                  </div>
                  <div className={`w-24 h-24 rounded-full ${service.bgPattern} absolute -top-8 -right-8 opacity-50`}></div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3 group/item">
                      <div className={`mt-1 w-5 h-5 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-600 group-hover/item:text-gray-900 transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className={`mt-8 pt-6 border-t border-gray-100`}>
                  <button className={`text-sm font-semibold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent group-hover:underline`}>
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Need a custom solution? We're here to help with any construction project.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 font-semibold shadow-lg hover:shadow-xl"
          >
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  );
}
