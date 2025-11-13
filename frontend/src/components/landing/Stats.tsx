import { useQuery } from '@tanstack/react-query';
import { getStats } from '@/services/stats';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const Stats = () => {
  const { data: stats, isLoading, isError } = useQuery({
    queryKey: ['stats'],
    queryFn: getStats,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isError) {
    return null; // Gracefully handle errors by not showing stats
  }

  const statsData = stats ? [
    { label: 'Active Users', value: formatNumber(stats.users), suffix: '+' },
    { label: 'Projects Created', value: formatNumber(stats.projects), suffix: '+' },
    { label: 'Tasks Completed', value: formatNumber(stats.tasks), suffix: '+' },
    { label: 'Uptime', value: stats.uptime.toFixed(1), suffix: '%' }
  ] : [];

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join thousands of developers and teams who are already building amazing applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="space-y-2">
                  <Skeleton className="h-12 w-20 mx-auto" />
                  <Skeleton className="h-4 w-24 mx-auto" />
                </CardContent>
              </Card>
            ))
          ) : (
            statsData.map((stat, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="space-y-2">
                  <div className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                    <span className="text-blue-600 dark:text-blue-400">{stat.suffix}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 font-medium">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};