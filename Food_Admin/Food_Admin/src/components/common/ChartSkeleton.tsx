//line chart Skeleton
export const LineChartSkeleton = () => {
  return (
    <div className="w-full animate-pulse">
      {/* Chart container skeleton */}
      <div className="relative h-80 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-4 flex flex-col justify-between h-64">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-8 h-3 bg-gray-200 dark:bg-gray-700 rounded"
            ></div>
          ))}
        </div>

        {/* Chart area with wave pattern */}
        <div className="ml-12 mr-4 h-64 relative overflow-hidden rounded">
          {/* Background grid lines */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-gray-200 dark:bg-gray-600"
                style={{ top: `${(i / 5) * 100}%` }}
              ></div>
            ))}
          </div>

          {/* Simulated area chart shape */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 400 240"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="skeletonGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    className="stop-gray-300 dark:stop-gray-600"
                    stopOpacity="0.8"
                  />
                  <stop
                    offset="100%"
                    className="stop-gray-200 dark:stop-gray-700"
                    stopOpacity="0.2"
                  />
                </linearGradient>
              </defs>
              <path
                d="M0,180 Q100,120 200,140 Q300,100 400,130 L400,240 L0,240 Z"
                fill="url(#skeletonGradient)"
                className="opacity-60"
              />
              <path
                d="M0,180 Q100,120 200,140 Q300,100 400,130"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-gray-300 dark:text-gray-600"
              />
            </svg>
          </div>
        </div>

        {/* X-axis labels */}
        <div className="ml-12 mr-4 mt-2 flex justify-between">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="w-12 h-3 bg-gray-200 dark:bg-gray-700 rounded"
            ></div>
          ))}
        </div>
      </div>

      {/* Legend skeleton */}
      <div className="flex items-center justify-center mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
};

// donut chart skeleton
export const DonutChartSkeleton = () => {
  return (
    <div className="rounded-2xl p-4">
      <div className="flex flex-col items-center animate-pulse">
        {/* Donut Chart Skeleton */}
        <div className="relative w-64 h-64 mb-6">
          {/* Outer donut ring */}
          <div className="absolute inset-0 rounded-full border-[32px] border-gray-200 dark:border-gray-700"></div>
          {/* Center content skeleton */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
            <div className="w-12 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>

        {/* Legend Skeleton */}
        <div className="flex flex-wrap justify-center gap-4 max-w-sm">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  index === 0
                    ? "bg-blue-200 dark:bg-blue-800"
                    : index === 1
                    ? "bg-green-200 dark:bg-green-800"
                    : index === 2
                    ? "bg-yellow-200 dark:bg-yellow-800"
                    : "bg-purple-200 dark:bg-purple-800"
                }`}
              ></div>
              <div className="w-16 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>

        {/* Additional loading dots for visual appeal */}
        <div className="flex space-x-1 mt-4">
          <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// Bar Chart Skeleton
export const BarChartSkeleton = () => {
  // Generate varied heights for bars to make it look more realistic
  const barHeights = [85, 65, 45, 75, 55, 35, 90, 40];

  return (
    <div className="p-4 rounded-2xl text-gray-700">
      <div className="h-80 animate-pulse">
        {/* Chart container */}
        <div className="relative h-full bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-4 flex flex-col justify-between h-64">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-3 bg-gray-200 dark:bg-gray-700 rounded"
              ></div>
            ))}
          </div>

          {/* Horizontal grid lines */}
          <div className="absolute left-12 right-4 top-4 h-64">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-gray-200 dark:bg-gray-600 opacity-50"
                style={{ top: `${(i / 5) * 100}%` }}
              ></div>
            ))}
          </div>

          {/* Bar chart skeleton */}
          <div className="ml-12 mr-4 h-64 flex items-end justify-between px-2">
            {barHeights.map((height, index) => (
              <div key={index} className="flex flex-col items-center w-10">
                {/* Bar with proper height */}
                <div
                  className={`w-8 rounded-t-md relative bg-gradient-to-t from-blue-200 via-blue-300 to-blue-400 dark:from-blue-800 dark:via-blue-700 dark:to-blue-600 animate-pulse`}
                  style={{
                    height: `${(height / 100) * 240}px`,
                    animationDelay: `${index * 0.1}s`,
                    animationDuration: "2s",
                  }}
                >
                  {/* Highlight effect on top */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-white dark:bg-gray-300 opacity-20 rounded-t-md"></div>
                </div>

                {/* Data label skeleton positioned above bar */}
                <div className="w-12 h-3 bg-gray-300 dark:bg-gray-600 rounded mt-1"></div>
              </div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="ml-12 mr-4 mt-3 flex justify-between px-2">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`h-3 bg-gray-200 dark:bg-gray-700 rounded ${
                  i === 0
                    ? "w-16"
                    : i === 1
                    ? "w-12"
                    : i === 2
                    ? "w-20"
                    : i === 3
                    ? "w-10"
                    : i === 4
                    ? "w-14"
                    : i === 5
                    ? "w-16"
                    : i === 6
                    ? "w-18"
                    : "w-12"
                }`}
              ></div>
            ))}
          </div>
        </div>

        {/* Legend skeleton */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-300 dark:bg-blue-700 rounded"></div>
            <div className="w-16 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>

        {/* Loading indicator dots */}
        <div className="flex justify-center space-x-1 mt-4">
          <div className="w-2 h-2 bg-blue-300 dark:bg-blue-600 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-blue-300 dark:bg-blue-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-blue-300 dark:bg-blue-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// Static Card
export const StatsCardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 animate-pulse"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Icon placeholder */}
          <div className="flex items-center justify-center w-12 h-12 bg-gray-200 rounded-xl dark:bg-gray-700">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>

          {/* Content section */}
          <div className="flex items-end justify-between mt-5">
            <div className="space-y-3">
              {/* Label skeleton with varying widths for each card */}
              <div
                className={`h-4 bg-gray-200 dark:bg-gray-700 rounded ${
                  index === 0
                    ? "w-28"
                    : index === 1
                    ? "w-24"
                    : index === 2
                    ? "w-32"
                    : "w-26"
                }`}
              ></div>

              {/* Value skeleton - varying widths to look more natural */}
              <div
                className={`h-7 bg-gray-300 dark:bg-gray-600 rounded ${
                  index === 0
                    ? "w-16"
                    : index === 1
                    ? "w-20"
                    : index === 2
                    ? "w-14"
                    : "w-18"
                }`}
              ></div>
            </div>

            {/* Percentage badge skeleton */}
            <div className="flex items-center px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-md space-x-1">
              {/* Arrow icon placeholder */}
              <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
              {/* Percentage text placeholder */}
              <div className="w-10 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
