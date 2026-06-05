"use client";

import React from "react";
import { Card, Button } from "@heroui/react";
import { ArrowUpRight } from "@gravity-ui/icons"; // Using Gravity UI for company/action icons

const topCompanies = [
  {
    id: "1",
    name: "Google Inc.",
    industry: "Technology",
    location: "Mountain View",
    activeJobs: 24,
    logoBg: "bg-blue-950/40 text-blue-400 border-blue-800/30",
    iconLetter: "G"
  },
  {
    id: "2",
    name: "Meta Platforms",
    industry: "Social Media",
    location: "Menlo Park",
    activeJobs: 18,
    logoBg: "bg-indigo-950/40 text-indigo-400 border-indigo-800/30",
    iconLetter: "M"
  },
  {
    id: "3",
    name: "Stripe",
    industry: "Fintech",
    location: "San Francisco",
    activeJobs: 12,
    logoBg: "bg-purple-950/40 text-purple-400 border-purple-800/30",
    iconLetter: "S"
  },
  {
    id: "4",
    name: "Tesla",
    industry: "Automotive",
    location: "Austin",
    activeJobs: 31,
    logoBg: "bg-red-950/40 text-red-400 border-red-800/30",
    iconLetter: "T"
  }
];

export default function MyTopCompanies() {
  return (
    <div className="w-full max-w-md rounded-xl border border-zinc-800/60 bg-[#161618] p-6 text-zinc-100 shadow-xl">
      {/* Header section */}
      <div className="flex items-center justify-between pb-6">
        <h3 className="text-xl font-semibold tracking-wide text-zinc-100">
          My Top Companies
        </h3>
        <button className="text-sm font-medium text-zinc-400 transition hover:text-zinc-200">
          View all
        </button>
      </div>

      {/* Companies List Container */}
      <div className="flex flex-col gap-4">
        {topCompanies.map((company) => (
          <div 
            key={company.id}
            className="flex items-center justify-between rounded-lg p-2 transition-colors duration-150 hover:bg-zinc-900/40"
          >
            {/* Left side: Logo Placeholder and Identity details */}
            <div className="flex items-center gap-3">
              {/* Fallback styling matching the dark aesthetic card look */}
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg border font-bold text-base ${company.logoBg}`}>
                {company.iconLetter}
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-zinc-200">
                  {company.name}
                </h4>
                <p className="text-xs text-zinc-500">
                  {company.industry} • {company.location}
                </p>
              </div>
            </div>

            {/* Right side: Active Job Counter badge structure */}
            <div className="text-right">
              <span className="block text-base font-bold text-zinc-200">
                {company.activeJobs}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                Active Jobs
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Action Button at footer */}
      <div className="pt-6">
        <Button 
          variant="bordered"
          className="w-full border-zinc-800 text-zinc-300 font-medium text-sm rounded-lg py-5 bg-transparent hover:bg-zinc-900/60 transition"
          endContent={<ArrowUpRight className="h-4 w-4 text-zinc-400" />}
        >
          View All Companies
        </Button>
      </div>
    </div>
  );
}