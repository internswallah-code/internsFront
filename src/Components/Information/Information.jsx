import { useState, useEffect } from "react";
import { Clock, ExternalLink, TrendingUp, Newspaper } from "lucide-react";

const SUMMARY_CHAR_LIMIT = 120;

export default function InformationPage() {
  const [activeTab, setActiveTab] = useState("news");
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [techNews, setTechNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `${import.meta.env.VITE_BASE_URL}/api/tech-news`,
        );
        const data = await res.json();
        if (!data.success) {
          if (data.details?.code === "rate_limit_exceeded") {
            throw new Error(
              "News is temporarily unavailable. Please check back in a few minutes.",
            );
          }
          throw new Error("Failed to fetch news");
        }
        setTechNews(data.articles);
      } catch (err) {
        console.log(err);
        setError("Failed to load tech news. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const toggleCard = (id) => {
    const newExpandedCards = new Set(expandedCards);
    if (newExpandedCards.has(id)) {
      newExpandedCards.delete(id);
    } else {
      newExpandedCards.add(id);
    }
    setExpandedCards(newExpandedCards);
  };

  const timeAgo = (dateString) => {
    const published = new Date(dateString);
    const now = new Date();
    const diffMs = now - published;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffMins < 60) return "Less than an hour ago";
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;
    return "Today";
  };

  const trendingFields = [
    {
      field: "Artificial Intelligence",
      growth: "+45%",
      jobs: 1250,
      icon: "🤖",
    },
    { field: "Cybersecurity", growth: "+38%", jobs: 890, icon: "🔒" },
    { field: "Cloud Computing", growth: "+32%", jobs: 1100, icon: "☁️" },
    { field: "Data Science", growth: "+28%", jobs: 950, icon: "📊" },
    { field: "DevOps", growth: "+25%", jobs: 780, icon: "⚙️" },
    { field: "Mobile Development", growth: "+22%", jobs: 670, icon: "📱" },
  ];

  const bulletinUpdates = [
    {
      time: "10:30 AM",
      update: "New batch of AI/ML internships added - 50+ positions available",
      type: "opportunity",
    },
    {
      time: "09:15 AM",
      update:
        "Tech salary report 2024: Average increase of 15% across all roles",
      type: "news",
    },
    {
      time: "08:45 AM",
      update: "Upcoming virtual job fair on Feb 15th - Register now!",
      type: "event",
    },
    {
      time: "Yesterday",
      update:
        "Partnership with 25+ new startups for exclusive internship programs",
      type: "announcement",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Bulletin</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest tech news, trending job opportunities,
            and industry insights. Your gateway to the most current information
            in the technology sector.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-sm border">
            <button
              onClick={() => setActiveTab("news")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "news"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Tech News
            </button>
            <button
              onClick={() => setActiveTab("trends")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "trends"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Trending Fields
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === "news" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Clock className="mr-2 h-6 w-6 text-blue-600" />
                  Latest Tech News (Last 24 Hours)
                </h2>

                {/* Loading State */}
                {loading && (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="bg-white rounded-lg border shadow-sm p-6 animate-pulse"
                      >
                        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Error State */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <p className="text-red-600 font-medium">{error}</p>
                  </div>
                )}

                {/* News Cards */}
                {!loading &&
                  !error &&
                  techNews.map((news) => {
                    const isExpanded = expandedCards.has(news.rank);
                    const isTruncated =
                      news.summary?.length > SUMMARY_CHAR_LIMIT;
                    const truncatedSummary = isTruncated
                      ? news.summary.slice(0, SUMMARY_CHAR_LIMIT).trimEnd() +
                        "..."
                      : news.summary;

                    return (
                      <div
                        key={news.rank}
                        onClick={() => toggleCard(news.rank)}
                        className="bg-white rounded-lg border shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                      >
                        <div className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              {/* Category + Source badges */}
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  {news.category}
                                </span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                                  <Newspaper className="w-3 h-3 mr-1" />
                                  {news.source}
                                </span>
                              </div>
                              {/* Title */}
                              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {news.title}
                              </h3>
                              {/* Summary — truncated when collapsed */}
                              {!isExpanded && (
                                <p className="text-gray-500 mt-4 leading-relaxed border-l-2 border-blue-100 pl-3">
                                  {truncatedSummary}
                                  {isTruncated && (
                                    <span className="ml-1 text-blue-400 font-medium not-italic hover:text-blue-600 transition-colors">
                                      see more
                                    </span>
                                  )}
                                </p>
                              )}
                              {/* Full summary when expanded */}
                              {isExpanded && (
                                <div className="mt-4">
                                  <p className="text-xs font-medium text-blue-600 tracking-widest mb-2">
                                    Summary
                                  </p>
                                  <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-700 leading-relaxed">
                                      {news.summary}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="px-6 pb-6">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500 flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {timeAgo(news.publishedAt)}
                            </span>
                            <a
                              href={news.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()} // prevent card toggle when clicking link
                              className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                              <ExternalLink className="w-4 h-4 mr-1" />
                              Read Full Article
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {activeTab === "trends" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <TrendingUp className="mr-2 h-6 w-6 text-blue-600" />
                  Trending Tech Fields
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {trendingFields.map((field, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg border shadow-sm hover:shadow-lg transition-shadow"
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{field.icon}</span>
                            <h3 className="text-lg font-semibold">
                              {field.field}
                            </h3>
                          </div>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {field.growth}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            Available positions
                          </span>
                          <span className="text-xl font-bold text-blue-600">
                            {field.jobs}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* News Bulletin */}
            <div className="bg-white rounded-lg border shadow-sm">
              <div className="p-6 pb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                  Live Updates
                </h3>
              </div>
              <div className="px-6 pb-6">
                <div className="space-y-4">
                  {bulletinUpdates.map((update, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-blue-200 pl-4 pb-4"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-blue-600">
                          {update.time}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                            update.type === "opportunity"
                              ? "border-green-500 text-green-700"
                              : update.type === "event"
                                ? "border-purple-500 text-purple-700"
                                : "border-blue-500 text-blue-700"
                          }`}
                        >
                          {update.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{update.update}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg border shadow-sm">
              <div className="p-6 pb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Platform Statistics
                </h3>
              </div>
              <div className="px-6 pb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Active Internships
                    </span>
                    <span className="font-bold text-blue-600">2,450+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Job Openings</span>
                    <span className="font-bold text-green-600">1,890+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Companies</span>
                    <span className="font-bold text-purple-600">850+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Success Stories
                    </span>
                    <span className="font-bold text-orange-600">15,000+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
