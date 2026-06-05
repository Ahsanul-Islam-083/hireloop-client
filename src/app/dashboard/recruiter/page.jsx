'use client'
import { DashboardStats } from '@/components/dashboard/DashboardStats';
import MyTopCompanies from '@/components/dashboard/MyTopCompanies';
import RecentApplications from '@/components/dashboard/RecentApplications';
import { useSession } from '@/lib/auth-client';
import { Briefcase, Persons, Thunderbolt, CircleCheck } from '@gravity-ui/icons';

const RecruiterDashboardHomePage = () => {

    const { data: session, isPending } = useSession();

    if (isPending) {
        return <div>Loading...</div>
    }

    const recruiterStats = [
        { title: "Total Job Posts", value: "48", icon: Briefcase },
        { title: "Total Applicants", value: "1,284", icon: Persons },
        { title: "Active Jobs", value: "18", icon: Thunderbolt },
        { title: "Jobs Closed", value: "32", icon: CircleCheck },
    ];

    return (
        <div>
            <h2 className='md:text-2xl font-bold'>Welcome back, {session?.user?.name}!</h2>
            <DashboardStats statsData={recruiterStats} />
            <div className="flex flex-col lg:flex-row gap-6 w-full items-start">
                {/* 65% area to the primary application log */}
                <div className="w-full lg:w-[65%]">
                    <RecentApplications />
                </div>

                {/* 35% area for quick metrics cards */}
                <div className="w-full lg:w-[35%]">
                    <MyTopCompanies />
                </div>
            </div>
        </div>
    );
};

export default RecruiterDashboardHomePage;