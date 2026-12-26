import React, { useState, useEffect } from 'react'
import {
  Search, Sparkles, Globe, Clock3, ArrowUpRight,
  Plus, Menu, FileText, ChevronDown,
  SlidersHorizontal, ExternalLink, ShieldCheck,
  History, Settings, ArrowRight, Bookmark
} from 'lucide-react'

const sampleSources = [
  {
    name: 'Official Documentation',
    url: 'developer.mozilla.org',
    type: 'Documentation',
    date: 'Updated recently',
    score: '98%',
    description: 'Technical documentation and verified reference material relevant to your research query.'
  },
  {
    name: 'Research Publication',
    url: 'arxiv.org',
    type: 'Research',
    date: 'Published recently',
    score: '94%',
    description: 'Research findings, methodology, and supporting evidence for the requested topic.'
  },
  {
    name: 'Technology Analysis',
    url: 'github.com',
    type: 'Technical source',
    date: 'Recently indexed',
    score: '91%',
    description: 'Technical implementation details and related source material.'
  }
]

function App() {
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedSource, setExpandedSource] = useState(null)
  const [showSourceOptions, setShowSourceOptions] = useState(false)
  const [selectedSource, setSelectedSource] = useState('All sources')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('Relevance')
  const [dateFilter, setDateFilter] = useState('Any time')
  const [searchHistory, setSearchHistory] = useState(() => {
    return JSON.parse(localStorage.getItem('searchHistory')) || []
  })
  const [showHistory, setShowHistory] = useState(false)

  const [savedSources, setSavedSources] = useState(() => {
    return JSON.parse(localStorage.getItem('savedSources')) || []
  })

  const [showSavedSources, setShowSavedSources] = useState(false)
  useEffect(() => {
    localStorage.setItem('savedSources', JSON.stringify(savedSources))
  }, [savedSources])



  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory))
  }, [searchHistory])


  const handleSearch = async (e) => {
    e.preventDefault()

    if (!query.trim()) {
      setError('Please enter a research query.')
      return
    }

    setError('')
    setLoading(true)
    setSearched(false)

    try {
      // Temporary demo loading until backend is connected
      await new Promise((resolve) => setTimeout(resolve, 1200))

      setSearched(true)
      setSearchHistory((prev) => [
        query.trim(),
        ...prev.filter((item) => item !== query.trim())
      ].slice(0, 10))
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100 flex">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} shrink-0 overflow-hidden border-r border-white/[0.07] bg-[#0b0e16] transition-all duration-300`}>
        <div className="w-64 p-5 flex flex-col min-h-screen">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Sparkles size={21} />
            </div>
            <div>
              <h1 className="font-bold text-lg">Produck<span className="text-violet-400">AI</span></h1>
              <p className="text-[10px] text-slate-500 tracking-[2px] uppercase">Agent Search</p>
            </div>
          </div>

          <button
            onClick={() => {
              setQuery('')
              setSearched(false)
              setError('')
              setLoading(false)
              setExpandedSource(null)
            }}
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-violet-600 hover:bg-violet-500 py-3 text-sm font-semibold mb-8"
          >
            <Plus size={17} /> New Research
          </button>

          <p className="text-[10px] uppercase tracking-[2px] text-slate-500 font-semibold mb-4">Workspace</p>
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 bg-violet-500/10 text-violet-300 text-sm">
              <Search size={17} /> Search Engine
            </button>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${showHistory
                ? 'bg-violet-500/10 text-violet-300'
                : 'text-slate-400 hover:bg-white/5'
                }`}
            >
              <History size={17} /> Research History
            </button>
            <button
              onClick={() => setShowSavedSources(!showSavedSources)}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${showSavedSources
                ? 'bg-violet-500/10 text-violet-300'
                : 'text-slate-400 hover:bg-white/5'
                }`}
            >
              <FileText size={17} /> Saved Sources
            </button>
          </nav>
          {showHistory && (
            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#111622] p-3">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-white">
                  Recent Searches
                </p>

                <button
                  type="button"
                  onClick={() => setSearchHistory([])}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Clear
                </button>
              </div>

              {searchHistory.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No search history yet.
                </p>
              ) : (
                <div className="space-y-1">
                  {searchHistory.map((item, index) => (
                    <button
                      key={`${item}-${index}`}
                      type="button"
                      onClick={() => {
                        setQuery(item)
                        setSearched(false)
                        setError('')
                        setShowHistory(false)
                      }}
                      className="w-full text-left text-xs text-slate-400 hover:text-violet-300 hover:bg-white/5 rounded-lg px-2 py-2 truncate"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {showSavedSources && (
            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#111622] p-3">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-white">
                  Bookmarked Sources
                </p>

                <span className="text-xs text-slate-500">
                  {savedSources.length}
                </span>
              </div>

              {savedSources.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No saved sources yet. Bookmark a source to see it here.
                </p>
              ) : (
                <div className="space-y-2">
                  {savedSources.map((source) => (
                    <div
                      key={source.url}
                      className="rounded-lg bg-white/[0.03] p-2"
                    >
                      <p className="text-xs font-medium text-slate-200">
                        {source.name}
                      </p>

                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-violet-300 hover:text-violet-200 break-all"
                      >
                        Visit source
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setSavedSources((prev) =>
                            prev.filter((item) => item.url !== source.url)
                          )
                        }
                        className="block mt-2 text-xs text-red-400 hover:text-red-300"
                      >
                        Remove bookmark
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="mt-auto">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 mb-5">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span className="text-xs font-semibold">Evidence first</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Discover and inspect sources before extracting evidence.</p>
            </div>
            <button className="flex items-center gap-3 text-slate-400 text-sm px-2 py-2">
              <Settings size={17} /> Settings
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-[72px] border-b border-white/[0.07] flex items-center justify-between px-5 md:px-9">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white">
              <Menu size={21} />
            </button>
            <span className="text-sm text-slate-400">Workspace <span className="mx-2 text-slate-600">/</span> <span className="text-white">Search</span></span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> System ready
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-700 flex items-center justify-center text-sm font-bold">A</div>
          </div>
        </header>

        <section className="max-w-5xl mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-12">
          {!searched && !loading && (
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs text-violet-300 mb-7">
                <Sparkles size={14} /> Intelligent source discovery
              </div>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight mb-5">
                Research beyond<br />
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">simple search.</span>
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Discover relevant sources, inspect their structure, and extract precise evidence with an AI-powered research engine.
              </p>
            </div>
          )}

          <form onSubmit={handleSearch}>
            <div className="rounded-2xl border border-white/10 bg-[#111622] shadow-2xl p-3 focus-within:border-violet-500/50">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a research question..."
                rows={2}
                className="w-full bg-transparent resize-none outline-none text-sm md:text-base text-white placeholder:text-slate-600 px-3 py-3"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowSourceOptions(!showSourceOptions)}
                      className="flex items-center gap-2 text-xs text-slate-400 border border-white/[0.08] rounded-lg px-3 py-2"
                    >
                      <Globe size={14} />
                      {selectedSource}
                      <ChevronDown size={13} />
                    </button>

                    {showSourceOptions && (
                      <div className="absolute top-full left-0 mt-2 w-44 rounded-xl border border-white/10 bg-[#111622] shadow-xl z-50 p-2">
                        {['All sources', 'Documentation', 'Research papers', 'GitHub'].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setSelectedSource(option)
                              setShowSourceOptions(false)
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs transition ${selectedSource === option
                              ? 'bg-violet-500/20 text-violet-300'
                              : 'text-slate-400 hover:bg-white/5 hover:text-white'
                              }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="relative hidden sm:block">
                    <button
                      type="button"
                      onClick={() => setShowFilters(!showFilters)}
                      className="flex items-center gap-2 text-xs text-slate-400 border border-white/[0.08] rounded-lg px-3 py-2"
                    >
                      <SlidersHorizontal size={14} /> Filters
                      <ChevronDown size={13} />
                    </button>

                    {showFilters && (
                      <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-white/10 bg-[#111622] shadow-xl z-50 p-4">

                        <p className="text-xs font-semibold text-white mb-2">
                          Sort by
                        </p>

                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="w-full bg-[#080b12] border border-white/10 rounded-lg p-2 text-xs text-slate-300 outline-none"
                        >
                          <option>Relevance</option>
                          <option>Newest first</option>
                          <option>Oldest first</option>
                        </select>

                        <p className="text-xs font-semibold text-white mt-4 mb-2">
                          Publication date
                        </p>

                        <select
                          value={dateFilter}
                          onChange={(e) => setDateFilter(e.target.value)}
                          className="w-full bg-[#080b12] border border-white/10 rounded-lg p-2 text-xs text-slate-300 outline-none"
                        >
                          <option>Any time</option>
                          <option>Past 24 hours</option>
                          <option>Past week</option>
                          <option>Past month</option>
                          <option>Past year</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => setShowFilters(false)}
                          className="w-full mt-4 bg-violet-600 hover:bg-violet-500 rounded-lg py-2 text-xs font-semibold text-white"
                        >
                          Apply filters
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <button type="submit" disabled={loading} className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 px-5 py-2.5 text-sm font-semibold">
                  {loading ? 'Researching...' : 'Search'} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </form>
          {error && (
            <p className="mt-3 px-3 text-sm text-red-400">
              {error}
            </p>
          )}

          {loading && (
            <div className="text-center py-16">
              <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>
              <p className="text-sm text-white font-medium">Discovering relevant sources...</p>
              <p className="text-xs text-slate-500 mt-2">Preparing your research workspace</p>
            </div>
          )}

          {!searched && !loading && (
            <div className="mt-9">
              <p className="text-xs text-slate-500 mb-4 text-center">TRY A RESEARCH QUESTION</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Latest developments in AI agents',
                  'Compare React and Next.js architecture',
                  'How do search engines rank sources?',
                  'Recent research on RAG systems'
                ].map((item) => (
                  <button key={item} onClick={() => setQuery(item)} className="text-left rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-violet-500/[0.06] p-4 text-sm text-slate-400 hover:text-white transition flex items-center justify-between gap-3">
                    {item} <ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {searched && (
            <div className="mt-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs text-slate-500 mb-2">RESEARCH RESULTS FOR</p>
                  <h3 className="text-lg font-semibold">{query}</h3>
                </div>
                <span className="text-xs text-amber-300 bg-amber-400/10 rounded-full px-3 py-2">Demo data — backend not connected</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[['Sources found', '03'], ['Inspected', '03'], ['Evidence extracted', 'Demo']].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                    <p className="text-xs text-slate-500 mb-2">{label}</p>
                    <p className="text-xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-sm">Discovered sources</h4>
                <span className="text-xs text-slate-500">Ranked by relevance</span>
              </div>
              <div className="space-y-3">
                {sampleSources.map((source, index) => (
                  <article
                    key={source.url}
                    onClick={() =>
                      setExpandedSource(
                        expandedSource === index ? null : index
                      )
                    }
                    className="rounded-xl border border-white/[0.08] bg-[#111622] p-5 hover:border-violet-500/30 transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-300 flex items-center justify-center">
                          <Globe size={17} />
                        </div>

                        <div>
                          <h5 className="font-semibold text-sm">{source.name}</h5>
                          <p className="text-xs text-slate-500 mt-1">{source.url}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-400 bg-emerald-400/10 rounded-md px-2.5 py-1">
                          {source.score} match
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSavedSources((prev) =>
                              prev.some((item) => item.url === source.url)
                                ? prev.filter((item) => item.url !== source.url)
                                : [...prev, source]
                            )
                          }}
                          className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-violet-300"
                          title="Save source"
                        >
                          <Bookmark
                            size={16}
                            fill={savedSources.some((item) => item.url === source.url) ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mt-4">
                      {source.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-white/[0.06] text-xs text-slate-500">
                      <span>{source.type}</span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={13} /> {source.date}
                      </span>

                      <span className="ml-auto text-violet-300 flex items-center gap-1">
                        Source #{index + 1}
                        <ExternalLink size={13} />
                      </span>
                    </div>

                    {expandedSource === index && (
                      <div className="mt-4 pt-4 border-t border-white/[0.06]">
                        <p className="text-xs font-semibold text-violet-300 mb-2">
                          Source Details
                        </p>

                        <p className="text-sm text-slate-400">
                          Website: {source.name}
                        </p>

                        <p className="text-sm text-slate-400 mt-1">
                          Relevance: {source.score}
                        </p>

                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 mt-3 text-sm text-violet-300 hover:text-violet-200"
                        >
                          Visit source <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        <footer className="max-w-5xl mx-auto px-5 md:px-10 pb-7">
          <div className="border-t border-white/[0.06] pt-5 flex flex-wrap justify-between gap-3 text-xs text-slate-600">
            <span>Produck AI Search Engine · Hackathon Project</span>
            <span className="flex items-center gap-2"><ShieldCheck size={13} /> Source-focused research</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
