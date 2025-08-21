import { useState } from "react"
import ProjectIntro from "./components/ProjectIntro"
import SearchBar from "./components/SearchBar"
import ResultsTable from "./components/ResultsTable"

const App = () => {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (keyword, email) => {
    if (!keyword.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch("http://localhost:8000/check-leaks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword, email }),
      })

      if (!response.ok) throw new Error("Failed to fetch data")

      const data = await response.json()
      console.log("API Response:", data)

      setResults(Array.isArray(data.leaks) ? data.leaks : [])
    } catch (error) {
      console.error("API Error:", error)
      setError("⚠️ An error occurred while fetching data. Please try again.")
      setResults([])
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black text-gray-100 overflow-hidden">
      {/* Add a global style to remove margin and padding */}
      <style jsx global>{`
        body, html {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <ProjectIntro />
        <SearchBar onSearch={handleSearch} />

        {/* Loader Animation */}
        {loading && (
          <div className="flex justify-center my-8">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-xl mx-auto mt-6 p-4 bg-red-900/80 text-red-100 border border-red-700 rounded-lg backdrop-blur-sm text-center">
            {error}
          </div>
        )}

        <ResultsTable results={results} />
      </div>
    </div>
  )
}

export default App

