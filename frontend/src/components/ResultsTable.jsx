
import { useState } from "react"

const ResultsTable = ({ results = [] }) => {
  const validResults = Array.isArray(results) ? results : []
  const [copied, setCopied] = useState(null)

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  if (validResults.length === 0) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 bg-slate-800/60 shadow-xl rounded-2xl border border-indigo-500/30 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
            Scan Results
          </h3>
          <span className="px-3 py-1 text-xs font-medium bg-slate-700 text-gray-300 rounded-full">0 findings</span>
        </div>

        <div className="p-8 flex flex-col items-center justify-center text-center border border-dashed border-gray-600 rounded-xl bg-slate-900/50">
          <div className="bg-indigo-900/30 p-4 rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-indigo-400"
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
          <h4 className="text-lg font-medium text-gray-300 mb-2">No Data Leaks Found</h4>
          <p className="text-gray-400 max-w-md">
            Your data appears to be secure. We recommend regular scans to ensure continued protection.
          </p>
        </div>

        <div className="mt-8 bg-indigo-900/20 border border-indigo-500/20 rounded-lg p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-indigo-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h4 className="text-sm font-medium text-indigo-300">Pro Tip</h4>
              <p className="mt-1 text-xs text-gray-400">
                Consider scanning your company domain to discover potential leaks across your organization.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-slate-800/60 shadow-xl rounded-2xl border border-indigo-500/30 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
          Scan Results
        </h3>
        <span className="px-3 py-1 text-xs font-medium bg-red-900/60 text-red-200 rounded-full">
          {validResults.length} {validResults.length === 1 ? "leak" : "leaks"} found
        </span>
      </div>

      <div className="space-y-4">
        {validResults.map((result, index) => (
          <div
            key={index}
            className="p-4 border border-red-500/30 rounded-lg shadow-md bg-slate-900/60 hover:bg-slate-800/60 transition duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="mr-3 p-2 bg-red-900/60 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-red-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <a
                  href={result}
                  className="text-indigo-300 font-medium hover:text-indigo-200 hover:underline transition-all truncate max-w-xs sm:max-w-md"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {result}
                </a>
              </div>

              <button
                onClick={() => copyToClipboard(result, index)}
                className="ml-2 p-2 text-gray-400 hover:text-indigo-300 focus:outline-none transition-colors duration-200"
                title="Copy to clipboard"
              >
                {copied === index ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-red-900/20 border border-red-500/20 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 pt-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-red-300">Security Alert</h4>
            <p className="mt-1 text-xs text-gray-400">
              We've detected potential data leaks. We recommend changing passwords and securing affected accounts
              immediately.
            </p>
          </div>
        </div>
      </div>

      {/* <div className="mt-6 flex justify-center">
        <button className="px-4 py-2 text-sm font-medium text-indigo-300 border border-indigo-500/30 rounded-lg hover:bg-indigo-900/30 transition duration-300">
          Download Full Report
        </button>
      </div> */}
    </div>
  )
}

export default ResultsTable

