import Calendar from '@/components/Calendar';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 transition-colors duration-300">
      <ThemeToggle />
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Interactive Calendar
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Beautiful calendar with smooth animations and event management
          </p>
        </div>
        <Calendar />
      </div>
    </div>
  );
}


