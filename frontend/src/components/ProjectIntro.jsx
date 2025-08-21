const ProjectIntro = () => {
    return (
      <div className="max-w-4xl mx-auto mt-8 mb-12 p-8 text-center bg-slate-800/60 shadow-2xl rounded-2xl border border-indigo-500/30 backdrop-blur-sm animate-fade-in">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full blur opacity-70"></div>
            <div className="relative bg-slate-900 p-5 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-indigo-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>
        </div>
  
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 mb-6">
          Data Leak Watchdog
        </h1>
  
        <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
          Our solution 
          <span className="font-semibold text-indigo-300">  detects leaked emails, API keys by scanning GitHub, </span>
          providing real-time alerts to prevent data breaches and enhance security.
        </p>
  
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <div className="flex items-center p-4 bg-slate-900/80 rounded-lg border border-indigo-500/20">
            <div className="mr-4 text-indigo-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-indigo-300">Real-Time Scanning</h3>
              <p className="text-sm text-gray-400">Continuous monitoring of data leaks</p>
            </div>
          </div>
  
          <div className="flex items-center p-4 bg-slate-900/80 rounded-lg border border-indigo-500/20">
            <div className="mr-4 text-indigo-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-indigo-300">Enterprise Security</h3>
              <p className="text-sm text-gray-400">Military-grade protection</p>
            </div>
          </div>
  
          <div className="flex items-center p-4 bg-slate-900/80 rounded-lg border border-indigo-500/20">
            <div className="mr-4 text-indigo-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-indigo-300">Instant Alerts</h3>
              <p className="text-sm text-gray-400">Immediate notification system</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  export default ProjectIntro
  
  