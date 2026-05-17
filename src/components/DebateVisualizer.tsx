"use client";

import { motion, Variants } from "framer-motion";
import { AgentDebate } from "@/types";
import { BrainCircuit, Activity, ShieldAlert, Mic } from "lucide-react";

interface Props {
  debate: AgentDebate;
}

export default function DebateVisualizer({ debate }: Props) {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.8 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
  };

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show"
      className="space-y-6"
    >
      {/* Stats Agent */}
      {debate.stats_analysis && (
        <motion.div variants={item} className="bg-secondary/50 p-5 rounded-xl border border-secondary-foreground/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <div className="flex items-center gap-2 mb-3 text-blue-400">
            <Activity size={20} />
            <h3 className="font-bold">Stats Analyst</h3>
          </div>
          <div className="text-sm text-secondary-foreground/80 whitespace-pre-wrap leading-relaxed">
            {debate.stats_analysis}
          </div>
        </motion.div>
      )}

      {/* Captain's Call */}
      {debate.strategist_plan && (
        <motion.div variants={item} className="bg-secondary/50 p-5 rounded-xl border border-secondary-foreground/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
          <div className="flex items-center gap-2 mb-3 text-amber-500">
            <BrainCircuit size={20} />
            <h3 className="font-bold">Captain's Call</h3>
          </div>
          <div className="text-sm text-secondary-foreground/80 whitespace-pre-wrap leading-relaxed">
            {debate.strategist_plan}
          </div>
        </motion.div>
      )}

      {/* Commentary */}
      {debate.commentary && (
        <motion.div variants={item} className="bg-primary/20 p-6 rounded-xl border border-primary/50 relative overflow-hidden shadow-[0_0_15px_rgba(37,99,235,0.2)]">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
          <div className="flex items-center gap-2 mb-3 text-primary-foreground">
            <Mic size={24} className="animate-pulse" />
            <h3 className="font-bold text-lg">Live Commentary</h3>
          </div>
          <div className="text-base text-primary-foreground/90 whitespace-pre-wrap font-medium italic leading-relaxed">
            {debate.commentary}
          </div>
        </motion.div>
      )}

      {/* Devil's Advocate */}
      {debate.devils_advocate_critique && (
        <motion.div variants={item} className="bg-destructive/20 p-5 rounded-xl border border-destructive/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-destructive"></div>
          <div className="flex items-center gap-2 mb-3 text-destructive-foreground">
            <ShieldAlert size={20} />
            <h3 className="font-bold">Devil's Advocate</h3>
          </div>
          <div className="text-sm text-destructive-foreground/90 whitespace-pre-wrap leading-relaxed">
            {debate.devils_advocate_critique}
          </div>
        </motion.div>
      )}

      {/* Captain's Response */}
      {debate.strategist_revision && (
        <motion.div variants={item} className="bg-secondary/50 p-5 rounded-xl border border-secondary-foreground/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
          <div className="flex items-center gap-2 mb-3 text-emerald-400">
            <BrainCircuit size={20} />
            <h3 className="font-bold">Captain's Response</h3>
          </div>
          <div className="text-sm text-secondary-foreground/80 whitespace-pre-wrap leading-relaxed">
            {debate.strategist_revision}
          </div>
        </motion.div>
      )}

      {/* Strategist Initial */}
      {debate.strategist_plan && (
        <motion.div variants={item} className="bg-secondary/50 p-5 rounded-xl border border-secondary-foreground/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
          <div className="flex items-center gap-2 mb-3 text-amber-500">
            <BrainCircuit size={20} />
            <h3 className="font-bold">Strategist</h3>
          </div>
          <div className="text-sm text-secondary-foreground/80 whitespace-pre-wrap leading-relaxed">
            {debate.strategist_plan}
          </div>
        </motion.div>
      )}

      {/* Commentary */}
      {debate.commentary && (
        <motion.div variants={item} className="bg-primary/20 p-6 rounded-xl border border-primary/50 relative overflow-hidden shadow-[0_0_15px_rgba(37,99,235,0.2)]">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
          <div className="flex items-center gap-2 mb-3 text-primary-foreground">
            <Mic size={24} className="animate-pulse" />
            <h3 className="font-bold text-lg">Commentary</h3>
          </div>
          <div className="text-base text-primary-foreground/90 whitespace-pre-wrap font-medium italic leading-relaxed">
            {debate.commentary}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
