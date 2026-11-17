"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { skillIcons } from "./icons";

export function Skills() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {skillGroups.map((group, groupIndex) => (
        <div key={group.label} className="flex flex-col gap-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {group.label}
          </h3>
          <div className="flex flex-col gap-2">
            {group.skills.map((skill, i) => {
              const Icon = skillIcons[skill];
              return (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: groupIndex * 0.05 + i * 0.04 }}
                  className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-sm text-zinc-300 transition-colors hover:border-amber-400/30 hover:text-zinc-50"
                >
                  {Icon && <Icon className="text-amber-400" size={16} />}
                  {skill}
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
