"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, Award, CheckCircle2, ExternalLink, FileCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs sm:text-sm uppercase tracking-widest font-mono text-cyan-400 mb-2">
            // Get to know me
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About <span className="gradient-text-cyber">&amp; Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full mt-4" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mb-16">
          {PORTFOLIO_DATA.stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 text-center hover:scale-105 transition-transform"
            >
              <div className="text-3xl sm:text-5xl font-extrabold gradient-text-cyber mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Work Experience Section */}
        <div id="experience" className="mt-20">
          <h3 className="text-2xl sm:text-3xl font-bold mb-10 flex items-center gap-3">
            <Briefcase className="w-7 h-7 text-cyan-400" />
            <span>Work History</span>
          </h3>

          <div className="relative border-l-2 border-slate-800/80 pl-6 sm:pl-10 space-y-12">
            {PORTFOLIO_DATA.experiences.map((exp, index) => (
              <div key={index} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:bg-white" />
                </div>

                <div className="glass-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-100">
                        {exp.role}
                      </h4>
                      <div className="text-cyan-400 font-semibold">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 glass-card px-3 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5 text-violet-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5 glass-card px-3 py-1 rounded-full">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6 text-sm sm:text-base text-slate-300">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50">
                    {exp.skills.map((skill, sIndex) => (
                      <span
                        key={sIndex}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        {PORTFOLIO_DATA.education && PORTFOLIO_DATA.education.length > 0 && (
          <div id="education" className="mt-20">
            <h3 className="text-2xl sm:text-3xl font-bold mb-10 flex items-center gap-3">
              <Award className="w-7 h-7 text-violet-400" />
              <span>Education &amp; Certifications</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-violet-500/40 transition-all hover:-translate-y-1 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-cyan-400 block">
                        {edu.period}
                      </span>
                      {edu.certificateUrl && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          <FileCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-lg font-bold text-slate-100 mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-slate-300 font-medium mb-3">
                      {edu.institution}
                    </p>

                    {edu.certificateUrl && (
                      <a
                        href={edu.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600/30 to-cyan-500/30 hover:from-violet-600 hover:to-cyan-500 text-slate-100 border border-violet-500/40 hover:border-cyan-400 shadow-md hover:shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-95 group/btn cursor-pointer my-2"
                        title="Click to view full certificate on Google Drive"
                      >
                        <Award className="w-4 h-4 text-amber-300 group-hover/btn:rotate-12 transition-transform" />
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5 text-cyan-300 group-hover/btn:translate-x-0.5 transition-transform" />
                      </a>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
