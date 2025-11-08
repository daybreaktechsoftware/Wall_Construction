import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Thandi Mokoena",
    role: "Homeowner",
    content:
      "Wall Construction turned our old kitchen into something straight out of a magazine. The attention to detail and quality of work were outstanding. Highly recommended!",
    rating: 5,
  },
  {
    name: "Yusuf Patel",
    role: "Business Owner",
    content:
      "We used Wall Construction for our office revamp in Sandton — absolutely top-notch service. The project ran smoothly, on time, and within budget. Excellent experience!",
    rating: 5,
  },
  {
    name: "Naledi Dlamini",
    role: "Property Manager",
    content:
      "Professional, efficient, and always reliable. Wall Construction has been our trusted partner for several projects, and they consistently deliver top-quality work.",
    rating: 5,
  },
  {
    name: "Shaun Naidoo",
    role: "Restaurant Owner",
    content:
      "From concept to completion, the team nailed it. They understood exactly what we wanted for our restaurant in Durban and made it even better than we imagined!",
    rating: 5,
  },
  {
    name: "Lerato Khumalo",
    role: "Homeowner",
    content:
      "Our bathroom renovation was handled with such care and precision. The crew was friendly, neat, and finished ahead of schedule. Absolutely brilliant service!",
    rating: 5,
  },
  {
    name: "Brandon Jacobs",
    role: "Retail Manager",
    content:
      "Wall Construction managed our store remodel in Cape Town with minimal downtime. Their professionalism and attention to detail made a huge difference. Five stars!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-blue-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative"
            >
              <div className="absolute top-6 right-6 text-blue-100">
                <Quote size={48} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>
              <div className="border-t pt-4">
                <div className="font-bold text-gray-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-blue-600">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
