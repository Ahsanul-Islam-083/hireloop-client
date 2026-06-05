"use client";

import React from "react";
import { Table, Chip } from "@heroui/react";
import { Ellipsis } from "@gravity-ui/icons"; // Using Gravity UI icons for any extra actions if needed

const mockApplications = [
  {
    id: "1",
    name: "Julianne Moore",
    role: "Senior Product Designer",
    dateApplied: "Oct 24, 2023",
    experience: "6 years",
    status: "Interviewing",
  },
  {
    id: "2",
    name: "Robert Downey",
    role: "Backend Engineer",
    dateApplied: "Oct 23, 2023",
    experience: "4 years",
    status: "New",
  },
  {
    id: "3",
    name: "Emma Stone",
    role: "Marketing Lead",
    dateApplied: "Oct 22, 2023",
    experience: "8 years",
    status: "Reviewing",
  },
  {
    id: "4",
    name: "Chris Pratt",
    role: "Product Manager",
    dateApplied: "Oct 21, 2023",
    experience: "5 years",
    status: "Rejected",
  },
];

// Helper to style HeroUI Chips according to the reference image design status colors
const getStatusChip = (status) => {
  switch (status) {
    case "Interviewing":
      return (
        <Chip 
          variant="soft" 
          className="bg-emerald-950/40 text-emerald-400 border border-emerald-800/30 font-medium text-xs rounded-full px-3 py-1"
        >
          Interviewing
        </Chip>
      );
    case "New":
      return (
        <Chip 
          variant="soft" 
          className="bg-zinc-800 text-zinc-300 border border-zinc-700/50 font-medium text-xs rounded-full px-3 py-1"
        >
          New
        </Chip>
      );
    case "Reviewing":
      return (
        <Chip 
          variant="soft" 
          className="bg-amber-950/40 text-amber-500 border border-amber-800/30 font-medium text-xs rounded-full px-3 py-1"
        >
          Reviewing
        </Chip>
      );
    case "Rejected":
      return (
        <Chip 
          variant="soft" 
          className="bg-rose-950/40 text-rose-400 border border-rose-980/30 font-medium text-xs rounded-full px-3 py-1"
        >
          Rejected
        </Chip>
      );
    default:
      return <Chip variant="soft">{status}</Chip>;
  }
};

export default function RecentApplications() {
  return (
    <div className="w-full max-w-4xl rounded-xl border border-zinc-800/60 bg-[#161618] p-6 text-zinc-100 shadow-xl">
      {/* Table Header Controls */}
      <div className="flex items-center justify-between pb-5">
        <h3 className="text-xl font-semibold tracking-wide text-zinc-100">
          Recent Applications
        </h3>
        <button className="text-sm font-medium text-zinc-400 transition hover:text-zinc-200">
          View all
        </button>
      </div>

      {/* HeroUI v3 Table Structure */}
      <Table className="w-full">
        <Table.ScrollContainer>
          <Table.Content aria-label="Recent applications tracking log table">
            <Table.Header>
              <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                Candidate Name
              </Table.Column>
              <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                Role
              </Table.Column>
              <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                Date Applied
              </Table.Column>
              <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                Experience
              </Table.Column>
              <Table.Column className="text-right text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                Status
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {mockApplications.map((app) => (
                <Table.Row 
                  id={app.id} 
                  key={app.id}
                  className="group transition-colors duration-150 hover:bg-zinc-900/30"
                >
                  {/* Candidate Name Cell with Placeholder Avatar styling */}
                  <Table.Cell className="py-4 text-sm font-medium text-zinc-200 border-b border-zinc-800/40">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-zinc-700/60 flex-shrink-0" />
                      <span>{app.name}</span>
                    </div>
                  </Table.Cell>

                  {/* Role Cell */}
                  <Table.Cell className="py-4 text-sm text-zinc-400 border-b border-zinc-800/40">
                    {app.role}
                  </Table.Cell>

                  {/* Date Applied Cell */}
                  <Table.Cell className="py-4 text-sm text-zinc-400 border-b border-zinc-800/40">
                    {app.dateApplied}
                  </Table.Cell>

                  {/* Experience Cell */}
                  <Table.Cell className="py-4 text-sm text-zinc-400 border-b border-zinc-800/40">
                    {app.experience}
                  </Table.Cell>

                  {/* Status Custom Chip Cell */}
                  <Table.Cell className="py-4 text-right border-b border-zinc-800/40">
                    <div className="flex justify-end">
                      {getStatusChip(app.status)}
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}