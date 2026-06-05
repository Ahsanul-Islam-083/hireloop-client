

import { getCompanyJobs } from '@/lib/api/jobs';
import React from 'react';
import { Table, Chip, Button } from '@heroui/react';
// Importing specific minimal UI icons from Gravity UI
import { Eye, Pencil, TrashBin } from '@gravity-ui/icons';
import { getLoggedInRecruiterCompany } from '@/lib/api/companies';

const RecruiterJobs = async () => {
    // const companyId = 'company_123';
    const company = await getLoggedInRecruiterCompany();
    const jobs = await getCompanyJobs(company._id) || [];

    console.log('jobs ==>', jobs);

    const getStatusChip = (status) => {
        const isActive = status?.toLowerCase() === 'active';
        return (
            <Chip
                variant="soft"
                className={
                    isActive
                        ? "bg-emerald-950/40 text-emerald-400 border border-emerald-800/30 font-medium text-xs rounded-full px-3 py-0.5"
                        : "bg-zinc-800 text-zinc-400 border border-zinc-700/50 font-medium text-xs rounded-full px-3 py-0.5"
                }
            >
                {status || 'Draft'}
            </Chip>
        );
    };

    return (
        <div className="w-full max-w-5xl mx-auto rounded-xl border border-zinc-800/60 bg-[#161618] p-6 text-zinc-100 shadow-xl mt-8">
            {/* Header controls section */}
            <div className="flex items-center justify-between pb-6">
                <div>
                    <h2 className="text-xl font-semibold tracking-wide text-zinc-100">
                        Manage All Jobs
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1">
                        View, update and manage your current job postings.
                    </p>
                </div>
            </div>

            {/* HeroUI v3 Compound Table */}
            <Table className="w-full">
                <Table.ScrollContainer>
                    <Table.Content aria-label="Company active job postings management table">
                        <Table.Header>
                            {/* Add the isRowHeader prop to your primary column like this */}
                            <Table.Column isRowHeader className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                                Job Title
                            </Table.Column>

                            <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                                Type / Category
                            </Table.Column>

                            <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                                Location
                            </Table.Column>

                            <Table.Column className="text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                                Status
                            </Table.Column>

                            <Table.Column className="text-right text-xs font-semibold uppercase tracking-wider text-zinc-500 pb-3 border-b border-zinc-800/60">
                                Action
                            </Table.Column>
                        </Table.Header>

                        <Table.Body>
                            {jobs.map((job) => (
                                <Table.Row
                                    id={job._id}
                                    key={job._id}
                                    className="group transition-colors duration-150 hover:bg-zinc-900/30"
                                >
                                    {/* Column 1: Job Title */}
                                    <Table.Cell className="py-4 text-sm font-medium text-zinc-200 border-b border-zinc-800/40">
                                        {job.jobTitle}
                                    </Table.Cell>

                                    {/* Column 2: Type / Category */}
                                    <Table.Cell className="py-4 text-sm text-zinc-400 border-b border-zinc-800/40">
                                        <div className="flex flex-col">
                                            <span className="capitalize text-zinc-300">{job.jobType}</span>
                                            <span className="text-xs text-zinc-500 capitalize">{job.jobCategory}</span>
                                        </div>
                                    </Table.Cell>

                                    {/* Column 3: Location */}
                                    <Table.Cell className="py-4 text-sm text-zinc-400 border-b border-zinc-800/40">
                                        <div className="flex flex-col">
                                            <span>{job.location}</span>
                                            <span className="text-xs text-zinc-500">
                                                {job.isRemote ? 'Remote' : 'On-site'}
                                            </span>
                                        </div>
                                    </Table.Cell>

                                    {/* Column 4: Status */}
                                    <Table.Cell className="py-4 border-b border-zinc-800/40">
                                        {getStatusChip(job.status)}
                                    </Table.Cell>

                                    {/* Column 5: Action Column with Icon Controls */}
                                    <Table.Cell className="py-4 text-right border-b border-zinc-800/40">
                                        <div className="flex justify-end items-center gap-2">
                                            {/* View Details Button */}
                                            <Button
                                                size="sm"
                                                variant="flat"
                                                className="text-zinc-300 hover:bg-zinc-800 text-xs font-medium rounded-md px-3 h-8 min-w-fit"
                                            >
                                                <Eye className="h-3.5 w-3.5" />
                                            </Button>

                                            {/* Edit Action */}
                                            <Button
                                                isIconOnly
                                                size="sm"
                                                variant="bordered"
                                                aria-label="Edit job details"
                                                className="border-zinc-700 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-md h-8 w-8 min-w-fit"
                                            >
                                                <Pencil className="h-3.5 w-3.5" />
                                            </Button>

                                            {/* Delete Action */}
                                            <Button
                                                isIconOnly
                                                size="sm"
                                                variant="light"
                                                aria-label="Delete job listing"
                                                className="text-rose-400 hover:text-rose-500 hover:bg-rose-950/20 rounded-md h-8 w-8 min-w-fit"
                                            >
                                                <TrashBin className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>

            {/* Fallback state when database returns no array values */}
            {jobs.length === 0 && (
                <div className="text-center py-12 text-sm text-zinc-500">
                    No active job listings discovered for this company profile.
                </div>
            )}
        </div>
    );
};

export default RecruiterJobs;