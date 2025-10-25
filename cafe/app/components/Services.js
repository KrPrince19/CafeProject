export default function Services() {
  const services = [
    { title: "Free Wi-Fi", emoji: "📶", desc: "Stay connected while you sip." },
    { title: "Custom Orders", emoji: "🎨", desc: "Your coffee, your way!" },
    { title: "Fast Delivery", emoji: "🚴‍♂️", desc: "Hot and fresh every time." },
  ];

  return (
    <section id="services" className="py-20 bg-white text-center">
      <h1 className="text-3xl font-bold text-[#b67b50] mb-10">Our Services</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 shadow-lg rounded-xl hover:scale-105 transition bg-[#fffaf6]"
          >
            <h2 className="text-2xl font-bold text-[#b67b50] mb-2">
              {s.emoji} {s.title}
            </h2>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
