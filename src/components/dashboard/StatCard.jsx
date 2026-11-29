// src/components/dashboard/StatCard.jsx
import { Card, Skeleton } from "@heroui/react";

/**
 * A single stat tile: icon on top, label, then a big value.
 *
 * Props
 * - icon:        a Gravity UI icon component, e.g. `FileText` (not `<FileText />`)
 * - label:       text above the value, e.g. "Total Job Posts"
 * - value:       number or string. Numbers are formatted (1284 -> "1,284")
 * - description: optional small text under the value, e.g. "+12 this week"
 * - isLoading:   show a skeleton instead of the content
 * - className:   extra classes for the card
 */
export default function StatCard({
  icon: Icon,
  label,
  value,
  description,
  isLoading = false,
  className = "",
}) {
  const displayValue =
    typeof value === "number" ? value.toLocaleString("en-US") : value ?? "—";

  return (
    <Card
      className={`min-h-44 justify-between gap-6 rounded-2xl border border-border p-6 ${className}`}
    >
      {isLoading ? (
        <>
          <Skeleton className="size-11 rounded-xl" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-8 w-20 rounded-md" />
          </div>
        </>
      ) : (
        <>
          {Icon && (
            <div className="flex size-11 items-center justify-center rounded-xl bg-default text-foreground">
              <Icon aria-hidden="true" className="size-5" />
            </div>
          )}

          <div>
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
              {displayValue}
            </p>
            {description && (
              <p className="mt-1 text-xs text-muted">{description}</p>
            )}
          </div>
        </>
      )}
    </Card>
  );
}
