// src/components/dashboard/DashboardStats.jsx
import StatCard from "./StatCard";

/**
 * A responsive grid of StatCards. Feed it any list of stats, so the same
 * component works for recruiters, job seekers, admins, etc.
 *
 * Props
 * - stats:         [{ id, label, value, icon, description? }, ...]
 * - isLoading:     show skeleton cards while data is loading
 * - loadingCount:  how many skeleton cards to show (default 4)
 * - className:     extra classes for the grid
 *
 * Example
 *   import { FileText, Persons } from "@gravity-ui/icons";
 *
 *   const stats = [
 *     { id: "posts", label: "Total Job Posts", value: 48, icon: FileText },
 *     { id: "applicants", label: "Total Applicants", value: 1284, icon: Persons },
 *   ];
 *
 *   <DashboardStats stats={stats} />
 */
export default function DashboardStats({
  stats = [],
  isLoading = false,
  loadingCount = 4,
  className = "",
}) {
  const items = isLoading
    ? Array.from({ length: loadingCount }, (_, i) => ({ id: `skeleton-${i}` }))
    : stats;

  return (
    <section
      aria-label="Dashboard statistics"
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-6 ${className}`}
    >
      {items.map(({ id, label, value, icon, description }) => (
        <StatCard
          key={id ?? label}
          icon={icon}
          label={label}
          value={value}
          description={description}
          isLoading={isLoading}
        />
      ))}
    </section>
  );
}
