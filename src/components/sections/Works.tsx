'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';

const features = [
    {
        id: 1,
        title: "This Is For You If",
        subtitle: "You're not falling apart",
        category: "Recognition",
        image: "https://picsum.photos/800/600?random=10",
        video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_MJ_compressed.mp4"
    },
    {
        id: 2,
        title: "What's Really Happening",
        subtitle: "You're not broken",
        category: "Understanding",
        image: "https://picsum.photos/800/600?random=11",
        video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Linvosges_compressed.mp4"
    },
    {
        id: 3,
        title: "Not Self-Help",
        subtitle: "Self-restorative reorientation",
        category: "Approach",
        image: "https://picsum.photos/800/600?random=12",
        video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Lutron_compressed.mp4"
    },
    {
        id: 4,
        title: "Internal Dialogue",
        subtitle: "What you don't say out loud",
        category: "Awareness",
        image: "https://picsum.photos/800/600?random=13",
        video: "https://www.prototypestudio.fr/wp-content/uploads/2025/10/Boucle_Beaumag.mp4"
    },
    {
        id: 5,
        title: "What Changes",
        subtitle: "Life becomes quieter",
        category: "Transformation",
        image: "https://picsum.photos/800/600?random=14",
        video: "https://www.prototypestudio.fr/wp-content/uploads/2025/02/Boucle_Hermes_compressed.mp4"
    }
];

const FeatureItem: React.FC<{
    item: typeof features[0];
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
                <img src={item.image} alt={item.subtitle} className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 group-hover:opacity-0" />
                <video
                    src={item.video}
                    muted
                    loop
                    autoPlay={false}
                    ref={(el) => {
                        if (el && isInView) el.play().catch(() => { });
                        else if (el) el.pause();
                    }}
                    playsInline
                    className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
            </div>
            <div className="mt-4 flex justify-between items-baseline md:hidden">
                <h3 className="text-2xl font-sans uppercase">{item.title}</h3>
                <span className="font-serif italic text-sm">{item.subtitle}</span>
            </div>
        </div>
    );
}

export const Works: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="relative bg-white" id="journey">
            {/* Sticky Header / Sidebar */}
            <div className="hidden xl:grid grid-w sticky top-[80px] z-10 pointer-events-none h-[calc(100vh-80px)] border-t border-black-8 bg-white/0 mix-blend-multiply">

                {/* Background decoration */}
                <div className="absolute top-1/2 left-0 w-full h-px bg-black-8 -translate-y-1/2"></div>
                <div className="absolute left-1/2 top-0 h-full w-[100vh] border border-black-8 rounded-full -translate-x-1/2"></div>

                {/* Counter */}
                <div className="col-span-2 pt-10">
                    <div className="flex gap-x-4 items-baseline">
                        <span className="text-[6rem] font-heading leading-none">0{activeIndex + 1}</span>
                        <span className="text-xl opacity-50">/{features.length < 10 ? `0${features.length}` : features.length}</span>
                    </div>
                </div>

                {/* Titles list */}
                <div className="col-start-9 col-end-10 pt-[45vh] flex justify-end">
                    <div className="relative font-serif italic text-lg w-full text-right">
                        {features.map((feature, i) => (
                            <div
                                key={feature.id}
                                className={`absolute top-0 right-0 w-full transition-opacity duration-500 whitespace-nowrap ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                            >
                                {feature.subtitle}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-start-10 col-end-13 pt-[45vh] flex justify-end">
                    <div className="relative font-serif italic text-lg w-full text-right">
                        {features.map((feature, i) => (
                            <div
                                key={feature.id}
                                className={`absolute top-0 right-0 w-full transition-opacity duration-500 whitespace-nowrap ${i === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                            >
                                {feature.category}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Feature List */}
                <div className="col-start-10 col-end-13 flex flex-col justify-end pb-10 pointer-events-auto">
                    {features.map((feature, i) => (
                        <a
                            key={feature.id}
                            href="#"
                            className={`text-right text-3xl uppercase font-sans mb-2 transition-opacity duration-300 ${i === activeIndex ? 'opacity-100' : 'opacity-30'}`}
                        >
                            {feature.title}
                        </a>
                    ))}
                </div>
            </div>

            {/* Scrolling Content */}
            <div className="grid-w relative z-20 xl:-mt-[100vh]">
                <div className="col-span-full xl:col-start-5 xl:col-end-9 py-20 xl:pt-[50vh] xl:pb-[50vh]">
                    {features.map((feature, index) => (
                        <FeatureItem key={feature.id} item={feature} index={index} onInView={setActiveIndex} />
                    ))}

                    <div className="flex justify-center mt-20">
                        <a href="#quiz" className="flex items-center gap-4 group">
                            <span className="w-2 h-2 bg-black rounded-full group-hover:w-4 transition-all duration-300"></span>
                            <span className="font-serif italic text-xl">Take the free quiz</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
