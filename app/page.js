'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function Home() {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [searchResponse, setSearchResponse] = useState(null);
  const [chatResponse, setChatResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // API Base URL
  //const API_BASE_URL = 'http://localhost:8001';
  const API_BASE_URL = 'https://multisearchgenapp-bhh8fwf8e9b7exhp.canadacentral-01.azurewebsites.net';

  // Handle Search
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setSearchResponse(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/search/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchQuery,
          max_results: 5,
        }),
      });

      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setSearchResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Chat
  const handleChat = async () => {
    if (!chatMessage.trim()) return;

    setLoading(true);
    setError(null);
    setChatResponse(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chatbot/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: chatMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Chat failed');
      }

      const data = await response.json();
      setChatResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🚀 GenAI Multi-App Platform
          </h1>
          <p className="text-gray-600">
            Powered by Google Gemini AI
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('search')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              activeTab === 'search'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            🔍 Search Engine
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              activeTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            💬 Knowledge Chatbot
          </button>
        </div>

        {/* Search Engine Tab */}
        {activeTab === 'search' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Search Engine
            </h2>
            
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                    Searching...
                  </span>
                ) : 'Search'}
              </button>
            </div>

            {/* Search Response */}
            {searchResponse && searchResponse.ok && (
              <div className="mt-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                    Query: {searchResponse.query}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
                    ✓ Success
                  </span>
                </div>
                
                <div className="p-8 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <div className="markdown-content">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        // Paragraphs
                        p: ({children}) => (
                          <p className="mb-4 text-gray-700 leading-relaxed text-base">
                            {children}
                          </p>
                        ),
                        // Headings
                        h1: ({children}) => (
                          <h1 className="text-3xl font-bold text-gray-900 mb-4 mt-6 pb-2 border-b-2 border-gray-200">
                            {children}
                          </h1>
                        ),
                        h2: ({children}) => (
                          <h2 className="text-2xl font-bold text-gray-900 mb-3 mt-6">
                            {children}
                          </h2>
                        ),
                        h3: ({children}) => (
                          <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-5">
                            {children}
                          </h3>
                        ),
                        h4: ({children}) => (
                          <h4 className="text-lg font-semibold text-gray-800 mb-2 mt-4">
                            {children}
                          </h4>
                        ),
                        // Lists
                        ul: ({children}) => (
                          <ul className="mb-4 ml-6 space-y-2 list-disc text-gray-700">
                            {children}
                          </ul>
                        ),
                        ol: ({children}) => (
                          <ol className="mb-4 ml-6 space-y-2 list-decimal text-gray-700">
                            {children}
                          </ol>
                        ),
                        li: ({children}) => (
                          <li className="text-gray-700 leading-relaxed">
                            {children}
                          </li>
                        ),
                        // Strong/Bold
                        strong: ({children}) => (
                          <strong className="font-bold text-gray-900">
                            {children}
                          </strong>
                        ),
                        // Emphasis/Italic
                        em: ({children}) => (
                          <em className="italic text-gray-800">
                            {children}
                          </em>
                        ),
                        // Code blocks and inline code
                        code({node, inline, className, children, ...props}) {
                          return inline ? (
                            <code className="bg-gray-100 text-pink-600 px-2 py-0.5 rounded font-mono text-sm border border-gray-200" {...props}>
                              {children}
                            </code>
                          ) : (
                            <code className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4 border border-gray-700" {...props}>
                              {children}
                            </code>
                          );
                        },
                        // Pre (code block wrapper)
                        pre: ({children}) => (
                          <pre className="mb-4 overflow-x-auto">
                            {children}
                          </pre>
                        ),
                        // Blockquotes
                        blockquote: ({children}) => (
                          <blockquote className="border-l-4 border-blue-500 pl-4 py-2 mb-4 italic text-gray-600 bg-blue-50 rounded-r">
                            {children}
                          </blockquote>
                        ),
                        // Tables
                        table: ({children}) => (
                          <div className="overflow-x-auto mb-4">
                            <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg">
                              {children}
                            </table>
                          </div>
                        ),
                        thead: ({children}) => (
                          <thead className="bg-gray-50">
                            {children}
                          </thead>
                        ),
                        tbody: ({children}) => (
                          <tbody className="bg-white divide-y divide-gray-200">
                            {children}
                          </tbody>
                        ),
                        tr: ({children}) => (
                          <tr className="hover:bg-gray-50 transition-colors">
                            {children}
                          </tr>
                        ),
                        th: ({children}) => (
                          <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-gray-300">
                            {children}
                          </th>
                        ),
                        td: ({children}) => (
                          <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-200">
                            {children}
                          </td>
                        ),
                        // Links
                        a: ({children, href}) => (
                          <a 
                            href={href} 
                            className="text-blue-600 hover:text-blue-800 underline hover:no-underline transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {children}
                          </a>
                        ),
                        // Horizontal rule
                        hr: () => (
                          <hr className="my-6 border-t-2 border-gray-200" />
                        ),
                      }}
                    >
                      {searchResponse.response}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
                <span className="text-xl">❌</span>
                <span><strong>Error:</strong> {error}</span>
              </div>
            )}
          </div>
        )}

        {/* Chatbot Tab */}
        {activeTab === 'chat' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Knowledge Chatbot
            </h2>
            
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChat()}
                placeholder="Chat with AI..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleChat}
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                    Sending...
                  </span>
                ) : 'Send'}
              </button>
            </div>

            {/* Chat Response */}
            {chatResponse && chatResponse.ok && (
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-xs text-gray-500 mb-1 font-medium">YOU</p>
                  <p className="text-gray-800">{chatResponse.query}</p>
                </div>
                
                <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500">
                  <p className="text-xs text-gray-500 mb-3 font-medium">AI ASSISTANT</p>
                  <div className="markdown-content">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        // Same components as above
                        p: ({children}) => (
                          <p className="mb-4 text-gray-700 leading-relaxed text-base">
                            {children}
                          </p>
                        ),
                        h1: ({children}) => (
                          <h1 className="text-3xl font-bold text-gray-900 mb-4 mt-6 pb-2 border-b-2 border-gray-200">
                            {children}
                          </h1>
                        ),
                        h2: ({children}) => (
                          <h2 className="text-2xl font-bold text-gray-900 mb-3 mt-6">
                            {children}
                          </h2>
                        ),
                        h3: ({children}) => (
                          <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-5">
                            {children}
                          </h3>
                        ),
                        h4: ({children}) => (
                          <h4 className="text-lg font-semibold text-gray-800 mb-2 mt-4">
                            {children}
                          </h4>
                        ),
                        ul: ({children}) => (
                          <ul className="mb-4 ml-6 space-y-2 list-disc text-gray-700">
                            {children}
                          </ul>
                        ),
                        ol: ({children}) => (
                          <ol className="mb-4 ml-6 space-y-2 list-decimal text-gray-700">
                            {children}
                          </ol>
                        ),
                        li: ({children}) => (
                          <li className="text-gray-700 leading-relaxed">
                            {children}
                          </li>
                        ),
                        strong: ({children}) => (
                          <strong className="font-bold text-gray-900">
                            {children}
                          </strong>
                        ),
                        em: ({children}) => (
                          <em className="italic text-gray-800">
                            {children}
                          </em>
                        ),
                        code({node, inline, className, children, ...props}) {
                          return inline ? (
                            <code className="bg-gray-100 text-pink-600 px-2 py-0.5 rounded font-mono text-sm border border-gray-200" {...props}>
                              {children}
                            </code>
                          ) : (
                            <code className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4 border border-gray-700" {...props}>
                              {children}
                            </code>
                          );
                        },
                        pre: ({children}) => (
                          <pre className="mb-4 overflow-x-auto">
                            {children}
                          </pre>
                        ),
                        blockquote: ({children}) => (
                          <blockquote className="border-l-4 border-indigo-500 pl-4 py-2 mb-4 italic text-gray-600 bg-indigo-50 rounded-r">
                            {children}
                          </blockquote>
                        ),
                        table: ({children}) => (
                          <div className="overflow-x-auto mb-4">
                            <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg">
                              {children}
                            </table>
                          </div>
                        ),
                        thead: ({children}) => (
                          <thead className="bg-gray-50">
                            {children}
                          </thead>
                        ),
                        tbody: ({children}) => (
                          <tbody className="bg-white divide-y divide-gray-200">
                            {children}
                          </tbody>
                        ),
                        tr: ({children}) => (
                          <tr className="hover:bg-gray-50 transition-colors">
                            {children}
                          </tr>
                        ),
                        th: ({children}) => (
                          <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-gray-300">
                            {children}
                          </th>
                        ),
                        td: ({children}) => (
                          <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-200">
                            {children}
                          </td>
                        ),
                        a: ({children, href}) => (
                          <a 
                            href={href} 
                            className="text-indigo-600 hover:text-indigo-800 underline hover:no-underline transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {children}
                          </a>
                        ),
                        hr: () => (
                          <hr className="my-6 border-t-2 border-gray-200" />
                        ),
                      }}
                    >
                      {chatResponse.response}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
                <span className="text-xl">❌</span>
                <span><strong>Error:</strong> {error}</span>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>Built with Next.js, FastAPI & Google Gemini AI</p>
        </footer>
      </div>
    </div>
  );
}