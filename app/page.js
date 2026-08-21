"use client";

import { useState } from "react";

const agents = [
  { name: "Riddhi", role: "L1 Senior", sla: "94%", reviews: 18, ownership: "Needs Focus" },
  { name: "Tania", role: "L1 Senior", sla: "96%", reviews: 15, ownership: "Good" },
  { name: "Shreyashkar", role: "L1 Senior", sla: "91%", reviews: 12, ownership: "Good" },
  { name: "Pallavi", role: "L1 Senior", sla: "97%", reviews: 22, ownership: "Strong" },
  { name: "Ranjan", role: "SME", sla: "89%", reviews: 9, ownership: "Needs Focus" }
];

const cards = [
  { title: "Open Cases", value: "42", change: "8 need attention" },
  { title: "SLA at Risk", value: "7", change: "3 high priority" },
  { title: "Pending Emails", value: "18", change: "5 overdue" },
  { title: "Reviews", value: "76", change: "This month" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="w-64 border-r border-slate-800 bg-slate-900 p-5">
          <div className="mb-8">
            <h1 className="text-xl font-bold">Gempundit</h1>
            <p className="text-sm text-slate-400">Support OS</p>
          </div>

          <nav className="space-y-2">
            {[
              "Dashboard",
              "Agents",
              "SLA & Cases",
              "Reviews",
              "Refunds",
              "Escalations",
              "Retention",
              "Lead Qualification",
              "Audits"
            ].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`w-full rounded-lg px-4 py-3 text-left text-sm ${
                  activeTab === item
                    ? "bg-violet-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <section className="flex-1 p-8">

          {/* HEADER */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Customer Support Operations</p>
              <h2 className="mt-1 text-3xl font-bold">{activeTab}</h2>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
              Today
            </div>
          </div>

          {/* KPI CARDS */}
          {activeTab === "Dashboard" && (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                  >
                    <p className="text-sm text-slate-400">{card.title}</p>
                    <p className="mt-2 text-3xl font-bold">{card.value}</p>
                    <p className="mt-2 text-xs text-slate-500">{card.change}</p>
                  </div>
                ))}
              </div>

              {/* PRIORITY SECTION */}
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                  <h3 className="text-lg font-semibold">Today's Priorities</h3>

                  <div className="mt-5 space-y-4">
                    <Priority
                      title="SLA breaches"
                      value="3"
                      status="High"
                    />
                    <Priority
                      title="Pending customer emails"
                      value="5"
                      status="High"
                    />
                    <Priority
                      title="Refunds requiring discussion"
                      value="4"
                      status="Medium"
                    />
                    <Priority
                      title="Reviews pending"
                      value="12"
                      status="Medium"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                  <h3 className="text-lg font-semibold">Team Snapshot</h3>

                  <div className="mt-5 space-y-4">
                    <Metric label="SLA Compliance" value="94%" />
                    <Metric label="Review Completion" value="82%" />
                    <Metric label="Email Queue Health" value="76%" />
                    <Metric label="Ownership Score" value="84%" />
                  </div>
                </div>

              </div>
            </>
          )}

          {/* AGENTS */}
          {activeTab === "Agents" && (
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="mb-5 text-lg font-semibold">Agent Performance</h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="p-3">Agent</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">SLA</th>
                      <th className="p-3">Reviews</th>
                      <th className="p-3">Ownership</th>
                    </tr>
                  </thead>

                  <tbody>
                    {agents.map((agent) => (
                      <tr
                        key={agent.name}
                        className="border-b border-slate-800"
                      >
                        <td className="p-3 font-medium">{agent.name}</td>
                        <td className="p-3 text-slate-400">{agent.role}</td>
                        <td className="p-3">{agent.sla}</td>
                        <td className="p-3">{agent.reviews}</td>
                        <td className="p-3">{agent.ownership}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* OTHER MODULES */}
          {activeTab !== "Dashboard" && activeTab !== "Agents" && (
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
              <h3 className="text-xl font-semibold">{activeTab}</h3>
              <p className="mt-2 text-slate-400">
                This module will be built next.
              </p>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}

function Priority({ title, value, status }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-800 p-4">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-slate-400">{value} items</p>
      </div>

      <span className="rounded-full bg-slate-700 px-3 py-1 text-xs">
        {status}
      </span>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-2 rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-violet-500"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}
