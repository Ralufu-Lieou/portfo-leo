import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';

const practices = [
  {
    number: '01',
    title: 'Mentoring & growth',
    description: 'Mentoring 5–6 junior designers through feedback, craft guidance and day-to-day design problem solving.'
  },
  {
    number: '02',
    title: 'Design quality',
    description: 'Supporting design reviews and quality checks to strengthen consistency, usability and attention to detail across deliverables.'
  },
  {
    number: '03',
    title: 'Team collaboration',
    description: 'Working across design, project and stakeholder groups to clarify requirements, align on direction and keep work moving.'
  }
];

export default function DesignLeadership() {
  return (
    <section id="leadership" className="relative bg-[#0B100D] text-[#F1F5F2] py-24 md:py-32 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <p className="text-[#00A86B] text-sm md:text-base font-medium tracking-wide mb-4">Beyond individual contribution</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">Helping people and products move forward.</h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-white/55 leading-relaxed">Design leadership is also about creating the conditions for good work — sharing context, raising quality and helping other designers grow.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
          {practices.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 border-b md:border-b-0 md:border-r last:md:border-r-0 border-white/15"
            >
              <span className="font-mono text-xs text-[#00A86B] tracking-widest">{item.number}</span>
              <h3 className="font-display text-xl md:text-2xl mt-8 mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/55 max-w-sm">{item.description}</p>
            </motion.article>
          ))}
        </div>
        <p className="mt-8 text-xs text-white/35">A collaborative leadership practice built through mentoring, review and shared delivery.</p>
      </div>
    </section>
  );
}
