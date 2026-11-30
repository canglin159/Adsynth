/**
 * Admin Leads Page
 *
 * Displays all leads from the unified lead generation system.
 * Supports filtering by status, search, and updating lead status/notes.
 */

import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getAllLeads, updateLead } from "~/db";
import { Search, Users, Mail, Phone, Building2, Tag, MessageSquare } from "lucide-react";
import { useState } from "react";

const getLeads = createServerFn({ method: "GET" }).handler(async () => {
  return getAllLeads();
});

const updateLeadStatus = createServerFn({ method: "POST" })
  .validator((data: { id: string; status: string; notes?: string }) => data)
  .handler(async (ctx) => {
    const updates: any = {};
    if (ctx.data.status) updates.status = ctx.data.status;
    if (ctx.data.notes !== undefined) updates.notes = ctx.data.notes;
    return updateLead(ctx.data.id, updates);
  });

export const Route = createFileRoute("/admin/leads")({
  loader: () => getLeads(),
  component: AdminLeads,
});

const STATUS_OPTIONS = ["all", "new", "contacted", "qualified", "lost", "converted"] as const;
const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  contacted: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  qualified: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  lost: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  converted: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

const SOURCE_LABELS: Record<string, string> = {
  contact: "Contact Form",
  free_sample: "Free Sample",
  free_audit: "Free Audit",
  lead_magnet: "Lead Magnet",
  website: "Website",
};

function AdminLeads() {
  const leads = Route.useLoaderData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<string | null>(null);
  const [statusUpdating, setStatusUpdating] = useState<string | null>(null);
  const [noteUpdating, setNoteUpdating] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const filtered = leads.filter((lead) => {
    const matchesSearch =
      search === "" ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.business_name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    setStatusUpdating(leadId);
    try {
      await updateLeadStatus({ data: { id: leadId, status: newStatus } });
      // Reload the page data
      window.location.reload();
    } catch {
      alert("Failed to update status");
    } finally {
      setStatusUpdating(null);
    }
  };

  const handleNoteSave = async (leadId: string) => {
    setNoteUpdating(leadId);
    try {
      await updateLeadStatus({ data: { id: leadId, notes: noteText } });
      setSelectedLead(null);
      setNoteText("");
      window.location.reload();
    } catch {
      alert("Failed to save notes");
    } finally {
      setNoteUpdating(null);
    }
  };

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    qualified: leads.filter((l) => l.status === "qualified").length,
    converted: leads.filter((l) => l.status === "converted").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Leads
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {leads.length} total lead{leads.length !== 1 ? "s" : ""} — unified from all sources
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {[
          { label: "Total", value: stats.total, color: "text-gray-900 dark:text-white" },
          { label: "New", value: stats.new, color: "text-blue-600 dark:text-blue-400" },
          { label: "Contacted", value: stats.contacted, color: "text-amber-600 dark:text-amber-400" },
          { label: "Qualified", value: stats.qualified, color: "text-purple-600 dark:text-purple-400" },
          { label: "Converted", value: stats.converted, color: "text-green-600 dark:text-green-400" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or business..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-800 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
          />
        </div>
        <div className="flex gap-2">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                statusFilter === status
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Name</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Contact</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Business</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Source</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Date</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-gray-500 dark:text-gray-400">
                  <Users className="mx-auto mb-2 h-8 w-8 opacity-50" />
                  <p>No leads found</p>
                  <p className="mt-1 text-xs">
                    {search || statusFilter !== "all"
                      ? "Try adjusting your search or filter"
                      : "Leads will appear here when visitors submit forms on your site"}
                  </p>
                </td>
              </tr>
            ) : (
              filtered.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                >
                  {/* Name */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700 dark:bg-brand-900 dark:text-brand-300">
                        {lead.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {lead.name}
                      </span>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                        <Mail className="h-3.5 w-3.5" />
                        <span className="text-xs">{lead.email}</span>
                      </div>
                      {lead.phone && (
                        <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-500">
                          <Phone className="h-3.5 w-3.5" />
                          <span className="text-xs">{lead.phone}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Business */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                      <Building2 className="h-3.5 w-3.5 text-gray-400" />
                      <span className="text-xs">{lead.business_name || "—"}</span>
                    </div>
                  </td>

                  {/* Source */}
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                      <Tag className="h-3 w-3" />
                      {SOURCE_LABELS[lead.source] || lead.source}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                      disabled={statusUpdating === lead.id}
                      className={`rounded-lg border-0 px-2.5 py-1.5 text-xs font-medium focus:ring-2 focus:ring-brand-500/20 ${STATUS_COLORS[lead.status] || ""}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="lost">Lost</option>
                      <option value="converted">Converted</option>
                    </select>
                  </td>

                  {/* Date */}
                  <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400">
                    {new Date(lead.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        setSelectedLead(selectedLead === lead.id ? null : lead.id);
                        setNoteText(lead.notes || "");
                      }}
                      className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Notes
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Notes Panel */}
      {selectedLead && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Notes for {leads.find((l) => l.id === selectedLead)?.name}
            </h3>
            <button
              onClick={() => {
                setSelectedLead(null);
                setNoteText("");
              }}
              className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Close
            </button>
          </div>
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 placeholder-gray-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
            placeholder="Add notes about this lead..."
          />
          <div className="mt-3 flex justify-end">
            <button
              onClick={() => handleNoteSave(selectedLead)}
              disabled={noteUpdating === selectedLead}
              className="rounded-lg bg-brand-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
            >
              {noteUpdating === selectedLead ? "Saving..." : "Save Notes"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}