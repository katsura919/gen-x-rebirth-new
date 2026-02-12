'use client';

import React from 'react';

const insights = [
    {
        id: "01",
        title: "What Keeps You Stuck",
        items: ["Loyalty to old roles that no longer fit", "Fear of disappointing people", "Confusing self-sacrifice with being good", "Believing rest must be earned", "Waiting for permission"]
    },
    {
        id: "02",
        title: "The Real Issue",
        items: ["Your motivation isn't broken", "Your discipline isn't broken", "Your mindset isn't broken", "Your internal authority was outsourced", "You can trust yourself again"]
    },
    {
        id: "03",
        title: "What Changes",
        items: ["Your body calms down", "Your decisions get cleaner", "Your 'no' needs no explaining", "Your home feels like refuge", "You live from dignity, not depletion"]
    },
    {
        id: "04",
        title: "Not Self-Help",
        items: ["Reclaim internal authority", "Stop managing through obligation", "Rebuild boundaries without guilt", "Design a structure that supports you", "Stop surviving. Start choosing."]
    }
];

export const Services: React.FC = () => {
    return (
        <section className="py-20 md:py-40 bg-white">
            <div className="grid-w mb-20 md:mb-40">
                <div className="col-span-full xl:col-start-8 xl:col-end-13 mb-20 md:mb-0">
                    <h2 className="text-[3rem] md:text-[6rem] uppercase leading-[0.8] text-right font-sans">
                        Your <br /> Journey
                    </h2>
                </div>
                <div className="col-span-full xl:col-span-5">
                    <h2 className="text-[3rem] md:text-[6rem] uppercase leading-[0.8] text-left font-sans">
                        Starts <br /> Here
                    </h2>
                </div>
            </div>

            <div className="grid-w gap-y-20">
                {insights.map((insight, idx) => (
                    <div key={insight.id} className="col-span-full md:col-span-3 xl:col-span-3 flex items-baseline gap-4">
                        <span className="font-serif italic text-xl">{insight.id}.</span>
                        <div>
                            <h3 className="text-2xl md:text-3xl mb-6 font-sans">{insight.title}</h3>
                            <ul className="flex flex-col gap-2">
                                {insight.items.map((item) => (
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
