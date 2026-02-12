import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const works = [
  {
    id: 1,
    client: "Marc Jacobs",
    project: "Valentine's Day",
    category: "Luxe",
    image: "https://picsum.photos/800/600?random=10",
    video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_MJ_compressed.mp4"
  },
  {
    id: 2,
    client: "Linvosges",
    project: "TVC 100 ans",
    category: "Luxe",
    image: "https://picsum.photos/800/600?random=11",
    video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Linvosges_compressed.mp4"
  },
  {
    id: 3,
    client: "Lutron",
    project: "The Light You Feel",
    category: "Luxe",
    image: "https://picsum.photos/800/600?random=12",
    video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Lutron_compressed.mp4"
  },
  {
    id: 4,
    client: "Beau Magazine",
    project: "Parco x Miu Miu",
    category: "Fashion",
    image: "https://picsum.photos/800/600?random=13",
    video: "https://www.prototypestudio.fr/wp-content/uploads/2025/10/Boucle_Beaumag.mp4"
  },
  {
      id: 5,
      client: "Hermès",
      project: "Home Collection",
      category: "Luxury",
      image: "https://picsum.photos/800/600?random=14",
      video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Hermes_compressed.mp4"
  }
];

const WorkItem: React.FC<{ 
    item: typeof works[0]; 
    index: number; 
    onInView: (index: number) => void 
}> = ({ item, index, onInView }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

    useEffect(() => {
        if (isInView) {
            onInView(index);
        }
    }, [isInView, index, onInView]);

    return (
        <div ref={ref} className="w-full mb-20 md:mb-40 group cursor-pointer">
            <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-200">
                <img src={item.image} alt={item.project} className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 group-hover:opacity-0" />
                <video 
                    src={item.video} 
                    muted 
                    loop 
                    autoPlay={false} // Autoplay policy often requires user interaction or IntersectionObserver logic for play/pause
                    ref={(el) => {
                        if (el && isInView) el.play().catch(() => {});
                        else if (el) el.pause();
                    }}
                    playsInline
                    className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                />
            </div>
            <div className="mt-4 flex justify-between items-baseline md:hidden">
                <h3 className="text-2xl font-sans uppercase">{item.client}</h3>
                <span className="font-serif italic text-sm">{item.project}</span>
            </div>
        </div>
    );
}

export const Works: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-white" id="works">
      {/* Sticky Header / Sidebar */}
      <div className="hidden xl:grid grid-w sticky top-[80px] z-10 pointer-events-none h-[calc(100vh-80px)] border-t border-black-8 bg-white/0 mix-blend-multiply">
          
          {/* Background decoration */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-black-8 -translate-y-1/2"></div>
          <div className="absolute left-1/2 top-0 h-full w-[100vh] border border-black-8 rounded-full -translate-x-1/2"></div>

          {/* Counter */}
          <div className="col-span-2 pt-10">
             <div className="flex gap-x-4 items-baseline">
                <span className="text-[6rem] font-heading leading-none">0{activeIndex + 1}</span>
                <span className="text-xl opacity-50">/{works.length < 10 ? `0${works.length}` : works.length}</span>
             </div>
          </div>

          {/* Titles list (Absolute positioning trick for changing text) */}
          <div className="col-start-9 col-end-10 pt-[45vh] flex justify-end">
              <div className="relative font-serif italic text-lg w-full text-right">
                  {works.map((work, i) => (
                      <div 
                        key={work.id} 
                        className={`absolute top-0 right-0 w-full transition-opacity duration-500 whitespace-nowrap ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                      >
                          {work.project}
                      </div>
                  ))}
              </div>
          </div>
          
           <div className="col-start-10 col-end-13 pt-[45vh] flex justify-end">
               <div className="relative font-serif italic text-lg w-full text-right">
                  {works.map((work, i) => (
                      <div 
                        key={work.id} 
                        className={`absolute top-0 right-0 w-full transition-opacity duration-500 whitespace-nowrap ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                      >
                          {work.category}
                      </div>
                  ))}
              </div>
           </div>
           
           {/* Client List */}
           <div className="col-start-10 col-end-13 flex flex-col justify-end pb-10 pointer-events-auto">
              {works.map((work, i) => (
                  <a 
                    key={work.id} 
                    href="#" 
                    className={`text-right text-3xl uppercase font-sans mb-2 transition-opacity duration-300 ${i === activeIndex ? 'opacity-100' : 'opacity-30'}`}
                  >
                      {work.client}
                  </a>
              ))}
           </div>
      </div>

      {/* Scrolling Content */}
      <div className="grid-w relative z-20 xl:-mt-[100vh]">
          <div className="col-span-full xl:col-start-5 xl:col-end-9 py-20 xl:pt-[50vh] xl:pb-[50vh]">
              {works.map((work, index) => (
                  <WorkItem key={work.id} item={work} index={index} onInView={setActiveIndex} />
              ))}
              
              <div className="flex justify-center mt-20">
                  <a href="#" className="flex items-center gap-4 group">
                    <span className="w-2 h-2 bg-black rounded-full group-hover:w-4 transition-all duration-300"></span>
                    <span className="font-serif italic text-xl">All our projects</span>
                 </a>
              </div>
          </div>
      </div>
    </section>
  );
};