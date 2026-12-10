
export default function StatCard({
  title,
  value,
  description,
  icon,
  color,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-[#1b1b1b]">

      {/* Icon */}
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
        style={{
          color: "var(--accent-color)",
          backgroundColor:
            "color-mix(in srgb, var(--accent-color) 12%, transparent)",
        }}
      >
        {icon}
      </div>

      {/* Value */}
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
        {value}
      </h2>

      {/* Title */}
      <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-300">
        {title}
      </p>

      {/* Description */}
      {description && (
        <p className="mt-2 text-xs text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
