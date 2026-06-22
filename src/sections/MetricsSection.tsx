import { motion } from "motion/react";

import { metricsContent } from "../lib/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

export type MetricsSectionContent = {
  id: string;
  items: ReadonlyArray<{
    value: string;
    label: string;
  }>;
};

export type MetricsSectionProps = {
  content?: MetricsSectionContent;
};

export function MetricsSection({ content = metricsContent }: MetricsSectionProps) {
  return (
    <section className="site-shell py-6 md:py-12" id={content.id}>
      <div className="rounded-[1.5rem] border border-[rgba(30,50,90,0.05)] bg-[rgba(30,50,90,0.02)] p-8 md:rounded-[3rem] md:p-16">
        <div className="grid grid-cols-1 divide-y divide-[rgba(30,50,90,0.1)] md:grid-cols-4 md:divide-x md:divide-y-0">
          {content.items.map((item, index) => (
            <motion.div
              className="px-2 py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pt-0 md:last:pb-0"
              initial="hidden"
              key={item.label}
              transition={{ duration: 0.65, delay: index * 0.08, ease: "easeOut" }}
              variants={fadeUp}
              viewport={{ once: true, amount: 0.4 }}
              whileInView="show"
            >
              <p className="text-5xl font-normal tracking-tight text-[#030303] md:text-6xl">{item.value}</p>
              <p className="mt-3 text-sm uppercase tracking-wider text-[#030303]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
