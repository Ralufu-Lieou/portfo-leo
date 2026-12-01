import React from 'react';
import { motion } from 'framer-motion';

const practices = [
  {
    number: '01',
    title: 'Mentoring & development',
    description: 'Mentoring 5–6 junior designers through regular feedback, craft guidance and day-to-day problem solving.'
  },
  {
    number: '02',
    title: 'Workload & delivery',
    description: 'Allocating tasks, balancing workloads and coordinating delivery so priorities, ownership and expectations stay clear.'
  },
  {
    number: '03',
    title: 'Design quality',
    description: 'Leading design reviews and quality checks, helping the team strengthen consistency, usability and execution.'
  },
  {
    number: '04',
    title: 'Stakeholder alignment',
    description: 'Working with project partners and stakeholders to clarify requirements, resolve questions and align on decisions.'
  },
  {
    number: '05',
    title: 'Design direction',
    description: 'Helping define the design approach and translating product priorities into a direction the team can act on.'
  }
];

export default function DesignLeadership() {
  return (
    <section id="leadership" className="relative bg-[#0B100D] text-[#F1F5F2] py-24 md:py-32 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <p className="text-[#00A86B] text-sm md:text-base font-medium tracking-wide mb-4">Design leadership</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">Creating the conditions for better design.</h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-white/55 leading-relaxed">My role extends beyond individual execution—supporting people, shaping direction and helping the team deliver thoughtful, consistent work.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/15">
          {practices.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="py-8 md:py-10 md:px-6 first:md:pl-0 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/15"
            >
              <span className="font-mono text-xs text-[#00A86B] tracking-widest">{item.number}</span>
              <h3 className="font-display text-lg md:text-xl mt-8 mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
