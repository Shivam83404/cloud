
"use client";

import { useState, useEffect, useMemo } from "react";

import {
  Cloud,
  LayoutDashboard,
  Calculator,
  Activity,
  Settings,
  Server,
  Wallet,
  Users,
  Zap,
  BookOpen,
  Search,
  X,
  GitCompare,
  FolderOpen,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    title: "Monthly Cloud Cost",
    value: "₹12,450",
    detail: "Estimated monthly spending",
    icon: Wallet,
  },
  {
    title: "Active Instances",
    value: "08",
    detail: "Simulated VM instances",
    icon: Server,
  },
  {
    title: "Total Users",
    value: "800",
    detail: "Expected workload",
    icon: Users,
  },
  {
    title: "Cloud Efficiency",
    value: "70%",
    detail: "Target utilisation",
    icon: Activity,
  },
];

const features = [
  {
    title: "Cloud Service Advisor",
    description:
      "Find the best cloud service and deployment model according to your workload.",
    detail: "IaaS · PaaS · SaaS",
    icon: Cloud,
    href: "/workload",
    color: "text-blue-400",
    hover: "hover:border-blue-500",
  },
  {
    title: "Monthly Cost Calculator",
    description:
      "Compare IaaS, reserved IaaS, PaaS, SaaS and on-premise costs.",
    detail: "ABES Cloud Rate Card",
    icon: Wallet,
    href: "/cost",
    color: "text-green-400",
    hover: "hover:border-green-500",
  },
  {
    title: "Auto Scaling Simulator",
    description:
      "Simulate workload changes over 24 hours and calculate required instances.",
    detail: "24 Hour Simulation",
    icon: Activity,
    href: "/scaling",
    color: "text-purple-400",
    hover: "hover:border-purple-500",
  },
  {
    title: "Cloud Configuration",
    description:
      "Configure workload settings and cloud system parameters.",
    detail: "70% Target Utilisation",
    icon: Settings,
    href: "/settings",
    color: "text-orange-400",
    hover: "hover:border-orange-500",
  },
  {
    title: "About Project",
    description:
      "Explore project introduction, objectives, key features and technologies used.",
    detail: "Project Overview",
    icon: BookOpen,
    href: "/about",
    color: "text-pink-400",
    hover: "hover:border-pink-500",
  },
  {
    title: "How We Decide",
    description:
      "Understand how CloudWise analyses workloads and recommends cloud service models.",
    detail: "Decision Methodology",
    icon: Calculator,
    href: "/how-we-decide",
    color: "text-cyan-400",
    hover: "hover:border-cyan-500",
  },
  {
    title: "Scenario Management",
    description:
      "View and manage your saved cloud scenarios.",
    detail: "Saved Scenarios",
    icon: FolderOpen,
    href: "/scenarios",
    color: "text-yellow-400",
    hover: "hover:border-yellow-500",
  },
  {
    title: "Scenario Compare",
    description:
      "Compare different cloud scenarios and their estimated costs.",
    detail: "Scenario Comparison",
    icon: GitCompare,
    href: "/scenario-compare",
    color: "text-indigo-400",
    hover: "hover:border-indigo-500",
  },
];

const globalPages = [
  {
    title: "Dashboard",
    description: "CloudWise dashboard and overview",
    href: "/",
    keywords: "home overview statistics",
  },
  {
    title: "Cloud Service Advisor",
    description: "Workload analysis and cloud recommendations",
    href: "/workload",
    keywords:
      "workload advisor recommendation iaas paas saas on premise deployment model operating system control",
  },
  {
    title: "Cost Calculator",
    description: "Calculate and compare cloud infrastructure costs",
    href: "/cost",
    keywords:
      "cost calculator pricing monthly yearly budget rate card reserved iaas paas saas on premise break even storage compute data transfer",
  },
  {
    title: "Auto Scaling Simulator",
    description: "Simulate workload and instance scaling",
    href: "/scaling",
    keywords:
      "auto scaling simulator instances utilisation cpu traffic peak demand 24 hours scale up scale down",
  },
  {
    title: "Settings",
    description: "Cloud configuration and system settings",
    href: "/settings",
    keywords:
      "settings configuration parameters target utilisation preferences",
  },
  {
    title: "About Project",
    description: "Project details, objectives and technologies",
    href: "/about",
    keywords:
      "about project cloudwise abes technology nextjs supabase vercel github",
  },
  {
    title: "How We Decide",
    description: "CloudWise decision-making methodology",
    href: "/how-we-decide",
    keywords:
      "decision methodology rules workload analysis recommendation service model selection",
  },
  {
    title: "Scenario Management",
    description: "View and manage saved scenarios",
    href: "/scenarios",
    keywords:
      "scenario scenarios saved create manage workload cost",
  },
  {
    title: "Scenario Compare",
    description: "Compare saved cloud scenarios",
    href: "/scenario-compare",
    keywords:
      "compare comparison scenario scenarios cost performance deployment",
  },
];

const cloudConcepts = [
  {
    title: "IaaS",
    description: "Infrastructure as a Service",
    keywords: "virtual machines servers storage networking infrastructure",
    href: "/workload",
  },
  {
    title: "PaaS",
    description: "Platform as a Service",
    keywords: "platform application development runtime database",
    href: "/workload",
  },
  {
    title: "SaaS",
    description: "Software as a Service",
    keywords: "software applications subscription browser",
    href: "/workload",
  },
  {
    title: "On-Premise",
    description: "Infrastructure hosted and managed locally",
    keywords: "local server hardware maintenance control",
    href: "/workload",
  },
  {
    title: "Storage",
    description: "Cloud storage and data requirements",
    keywords: "database files capacity data gb tb",
    href: "/cost",
  },
  {
    title: "Compute",
    description: "Cloud computing resources",
    keywords: "cpu processing cores virtual machines instances",
    href: "/cost",
  },
  {
    title: "Break-even Analysis",
    description: "Compare costs over time",
    keywords: "break even cost savings monthly yearly",
    href: "/cost",
  },
  {
    title: "Auto Scaling",
    description: "Adjust instances according to workload",
    keywords: "scaling utilisation instances traffic demand",
    href: "/scaling",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [savedScenarios, setSavedScenarios] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Load saved scenarios from the existing API.
  useEffect(() => {
    async function loadScenarios() {
      try {
        const response = await fetch("/api/scenarios");

        if (!response.ok) return;

        const data = await response.json();

        const records = Array.isArray(data)
          ? data
          : data.scenarios ||
            data.data ||
            data.records ||
            [];

        if (Array.isArray(records)) {
          setSavedScenarios(records);
        }
      } catch (error) {
        console.error("Could not load saved scenarios:", error);
      }
    }

    loadScenarios();
  }, []);

  // Build a global search index.
  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    const pageResults = globalPages.map((item) => ({
      ...item,
      category: "Page",
    }));

    const featureResults = features.map((item) => ({
      title: item.title,
      description: item.description,
      href: item.href,
      keywords: item.detail,
      category: "Feature",
    }));

    const statResults = stats.map((item) => ({
      title: item.title,
      description: `${item.value} - ${item.detail}`,
      href: "/",
      keywords: `${item.title} ${item.value} ${item.detail}`,
      category: "Dashboard",
    }));

    const conceptResults = cloudConcepts.map((item) => ({
      ...item,
      category: "Cloud Concept",
    }));

    // Search actual saved scenario records returned by the API.
    const scenarioResults = savedScenarios.map((scenario, index) => {
      const title =
        scenario.name ||
        scenario.title ||
        scenario.scenarioName ||
        scenario.scenario_name ||
        `Saved Scenario ${index + 1}`;

      const details = Object.entries(scenario)
        .map(([key, value]) => {
          if (value === null || typeof value === "object") return "";
          return `${key} ${value}`;
        })
        .join(" ");

      return {
        title: String(title),
        description: "Saved cloud scenario",
        keywords: details,
        href: "/scenarios",
        category: "Saved Scenario",
      };
    });

    const allResults = [
      ...pageResults,
      ...featureResults,
      ...statResults,
      ...conceptResults,
      ...scenarioResults,
    ];

    const matched = allResults.filter((item) => {
      const searchableText =
        `${item.title} ${item.description} ${item.keywords || ""} ${item.category}`
          .toLowerCase();

      return searchableText.includes(query);
    });

    // Remove duplicate results with the same title and URL.
    const uniqueResults = matched.filter(
      (item, index, array) =>
        array.findIndex(
          (result) =>
            result.title === item.title &&
            result.href === item.href
        ) === index
    );

    return uniqueResults.slice(0, 12);
  }, [search, savedScenarios]);

  const filteredStats = stats.filter((item) =>
    `${item.title} ${item.value} ${item.detail}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredFeatures = features.filter((item) =>
    `${item.title} ${item.description} ${item.detail}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function clearSearch() {
    setSearch("");
    setShowSearchResults(false);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 hidden md:block">

        <div className="flex items-center gap-3 mb-12">
          <Cloud className="text-blue-400" size={32} />
          <h1 className="text-2xl font-bold">CloudWise</h1>
        </div>

        <nav className="space-y-3">

          <a
            href="/"
            className="flex gap-3 items-center bg-blue-600 p-3 rounded-xl"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </a>

          <a
            href="/workload"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Cloud size={20} />
            Cloud Advisor
          </a>

          <a
            href="/cost"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Calculator size={20} />
            Cost Calculator
          </a>

          <a
            href="/scaling"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Activity size={20} />
            Auto Scaling
          </a>

          <a
            href="/scenarios"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <FolderOpen size={20} />
            Scenarios
          </a>

          <a
            href="/scenario-compare"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <GitCompare size={20} />
            Scenario Compare
          </a>

          <a
            href="/settings"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Settings size={20} />
            Settings
          </a>

          <a
            href="/about"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <BookOpen size={20} />
            About Project
          </a>

          <a
            href="/how-we-decide"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Calculator size={20} />
            How We Decide
          </a>

        </nav>

        <div className="mt-16 bg-slate-800 p-4 rounded-xl">
          <Zap className="text-yellow-400 mb-2" />
          <p className="font-semibold">Cloud Intelligence</p>
          <p className="text-sm text-slate-400 mt-2">
            Make smarter cloud decisions.
          </p>
        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-6 md:p-10">

        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-10">

          <div>
            <p className="text-slate-400 text-sm">
              ABES Cloud Computing Project
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Cloud Dashboard
            </h2>

            <p className="text-slate-400 mt-2">
              Manage and analyse your cloud workload.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">

            {/* Global Search Bar */}
            <div className="relative w-full sm:w-96">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") clearSearch();

                  if (
                    e.key === "Enter" &&
                    searchResults.length > 0
                  ) {
                    window.location.href = searchResults[0].href;
                  }
                }}
                placeholder="Search anything in CloudWise..."
                aria-label="Search all CloudWise pages and features"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-12 pr-10 text-white placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              )}

              {/* Global Search Results */}
              {search && showSearchResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-96 overflow-y-auto">

                  <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs text-slate-400 uppercase tracking-wider">
                      Search Results
                    </span>

                    <span className="text-xs text-blue-400">
                      {searchResults.length} found
                    </span>
                  </div>

                  {searchResults.length > 0 ? (
                    searchResults.map((item, index) => (
                      <a
                        key={`${item.title}-${item.href}-${index}`}
                        href={item.href}
                        className="flex items-start gap-3 p-3 hover:bg-slate-800 border-b border-slate-800 last:border-0 transition"
                      >
                        <div className="mt-1 text-blue-400">
                          <ArrowRight size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="font-medium text-sm text-white">
                            {item.title}
                          </p>

                          <p className="text-xs text-slate-400 mt-1">
                            {item.description}
                          </p>

                          <span className="inline-block text-xs text-blue-400 mt-2">
                            {item.category}
                          </span>
                        </div>
                      </a>
                    ))
                  ) : (
                    <div className="p-6 text-center">
                      <Search
                        size={25}
                        className="mx-auto text-slate-500 mb-3"
                      />

                      <p className="text-sm font-semibold">
                        No results found
                      </p>

                      <p className="text-xs text-slate-400 mt-2">
                        Try another keyword or cloud concept.
                      </p>
                    </div>
                  )}

                </div>
              )}

            </div>

            <div className="bg-slate-800 px-4 py-3 rounded-xl text-sm whitespace-nowrap">
              <span className="text-green-400">●</span> System Online
            </div>

          </div>

        </header>

        {/* Statistics Cards */}
        {(!search || filteredStats.length > 0) && (
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {filteredStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
                >

                  <div className="flex justify-between items-center">
                    <p className="text-slate-400">{item.title}</p>
                    <Icon className="text-blue-400" />
                  </div>

                  <h3 className="text-3xl font-bold mt-5">
                    {item.value}
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    {item.detail}
                  </p>

                </div>
              );
            })}

          </section>
        )}

        {/* Dashboard Features */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          {filteredFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                className={`block bg-slate-900 border border-slate-800 p-7 rounded-2xl ${item.hover} hover:-translate-y-1 transition duration-300`}
              >

                <Icon className={`${item.color} mb-4`} size={35} />

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p className="text-slate-400 mt-3">
                  {item.description}
                </p>

                <p className={`${item.color} mt-5 font-medium`}>
                  {item.detail}
                </p>

              </a>
            );
          })}

        </section>

        {/* No Dashboard Results */}
        {search &&
          filteredStats.length === 0 &&
          filteredFeatures.length === 0 && (
            <div className="text-center py-10">
              <p className="text-slate-400">
                Dashboard cards matching this search are not available.
                Check the global search results above.
              </p>
            </div>
          )}

        {/* Footer */}
        <footer className="text-center text-slate-500 mt-12 text-sm">
          CloudWise © 2026 | ABES Engineering College
        </footer>

      </main>
    </div>
  );
}
