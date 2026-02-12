import React from 'react';

const services = [
  {
    id: "01",
    title: "Branding",
    items: ["Art direction", "Brand Strategy", "Tone & Voice", "Insights", "Content strategy"]
  },
  {
    id: "02",
    title: "Creative",
    items: ["Storytelling", "Copywriting", "Social media guidelines", "Photo + Video direction", "3D Visualisation"]
  },
  {
    id: "03",
    title: "Production",
    items: ["Scouting", "Production management", "Content creation", "Live action filming", "Experience"]
  },
  {
    id: "04",
    title: "Post-production",
    items: ["Editing", "2D/3D Animation", "Colorgrading", "Visual effect", "Finishing"]
  }
];

export const Services: React.FC = () => {
  return (
    <section className="py-20 md:py-40 bg-white">
      <div className="grid-w mb-20 md:mb-40">
        <div className="col-span-full xl:col-start-8 xl:col-end-13 mb-20 md:mb-0">
             <h2 className="text-[3rem] md:text-[6rem] uppercase leading-[0.8] text-right font-sans">
                Our <br/> services
             </h2>
        </div>
        <div className="col-span-full xl:col-span-5">
             <h2 className="text-[3rem] md:text-[6rem] uppercase leading-[0.8] text-left font-sans">
                At your <br/> services
             </h2>
        </div>
      </div>

      <div className="grid-w gap-y-20">
        {services.map((service, idx) => (
           <div key={service.id} className="col-span-full md:col-span-3 xl:col-span-3 flex items-baseline gap-4">
              <span className="font-serif italic text-xl">{service.id}.</span>
              <div>
                  <h3 className="text-2xl md:text-3xl mb-6 font-sans">{service.title}</h3>
                  <ul className="flex flex-col gap-2">
                      {service.items.map((item) => (
                          <li key={item} className="text-gray-500 text-lg md:text-xl">{item}</li>
                      ))}
                  </ul>
              </div>
           </div>
        ))}
      </div>
    </section>
  );
};