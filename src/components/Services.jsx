const services = [
 {
  title: "Staffing & Accommodation",
  desc: "Providing skilled manpower and comfortable accommodation solutions tailored to your business needs.",
  img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
},
  {
    title: "Supply Chain",
    desc: "Efficient supply chain management tailored to your business needs.",
    img: "https://cdn-icons-png.flaticon.com/512/2920/2920329.png",
  },
  {
    title: "Logistics",
    desc: "Fast and secure logistics services across international markets.",
    img: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
  },
  {
    title: "Consulting",
    desc: "Expert advice to grow your global trade business effectively.",
    img: "https://cdn-icons-png.flaticon.com/512/4140/4140037.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-100 py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition text-center"
          >
            {/* Image */}
            <img
              src={service.img}
              alt={service.title}
              className="w-16 h-16 mx-auto mb-4"
            />

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}