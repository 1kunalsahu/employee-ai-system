import { useState } from 'react'
import api from '../api/axiosInstance'

function AIRecommendations() {
  const [recommendation, setRecommendation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generateRecommendation = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await api.post('/ai/recommend')
      setRecommendation(response.data.recommendation)
    } catch (err) {
      setError(err.response?.data?.message || 'AI recommendation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">AI Recommendation Display</h2>
          <p className="mt-2 text-slate-600">Generate promotion advice, rankings, training suggestions, and feedback.</p>
        </div>
        <button onClick={generateRecommendation} disabled={loading} className="rounded-md bg-cyan-700 px-5 py-2 font-semibold text-white hover:bg-cyan-800 disabled:opacity-60">
          {loading ? 'Generating...' : 'Generate AI Report'}
        </button>
      </div>

      {error && <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        {recommendation ? (
          <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{recommendation}</pre>
        ) : (
          <p className="text-slate-600">Click the button to generate AI-based employee analytics.</p>
        )}
      </section>
    </main>
  )
}

export default AIRecommendations
