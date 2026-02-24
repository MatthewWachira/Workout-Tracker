
//Homepage for Workout App


export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-400 via-pink-200 to-yellow-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 overflow-hidden">
      {/* Large SVG fitness illustration */}
      <svg className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="720" cy="400" rx="700" ry="320" fill="#60a5fa" fillOpacity="0.15" />
        <ellipse cx="400" cy="700" rx="300" ry="120" fill="#f472b6" fillOpacity="0.12" />
        <ellipse cx="1100" cy="200" rx="200" ry="80" fill="#fbbf24" fillOpacity="0.10" />
        {/* Dumbbell SVG icon, stylized */}
        <g opacity="0.18">
          <rect x="600" y="370" width="240" height="60" rx="20" fill="#22223b" />
          <rect x="590" y="355" width="30" height="90" rx="10" fill="#60a5fa" />
          <rect x="820" y="355" width="30" height="90" rx="10" fill="#60a5fa" />
        </g>
      </svg>

      <main className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center justify-center py-24 px-4">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white drop-shadow-xl text-center mb-6">
          Workout Tracker
        </h1>
        <p className="text-xl sm:text-2xl text-gray-700 dark:text-blue-100 font-medium text-center max-w-2xl mb-10 drop-shadow">
          Track your progress, favorite your best routines, and stay motivated on your fitness journey.
        </p>
        {/* WorkoutList component will be added here */}
        <div className="mt-8 text-center text-gray-500 dark:text-gray-400 text-lg">Start by adding your first workout!</div>
      </main>
    </div>
  );
}
