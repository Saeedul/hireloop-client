'use client';

import React from 'react';
import { CircleCheck, FileText, Persons, Thunderbolt } from "@gravity-ui/icons";
import { useSession } from "@/lib/auth-client";
import DashboardStats from "@/components/dashboard/DashboardStats";

const recruiterStats = [
    { id: "total-posts", label: "Total Job Posts", value: 48, icon: FileText },
    { id: "total-applicants", label: "Total Applicants", value: 1284, icon: Persons },
    { id: "active-jobs", label: "Active Jobs", value: 18, icon: Thunderbolt },
    { id: "jobs-closed", label: "Jobs Closed", value: 32, icon: CircleCheck },
];

const RecruiterDashboardHomePage = () => {
    const { data: session, isPending } = useSession();
    const user = session?.user;

    return (
        <div className="space-y-10 p-6 lg:p-10">
            <h2 className="text-4xl">
                Welcome back{user?.name ? `, ${user.name}` : ""}.
            </h2>

            <DashboardStats stats={recruiterStats} isLoading={isPending} />
        </div>
    );
};

export default RecruiterDashboardHomePage;
