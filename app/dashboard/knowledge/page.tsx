"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// Removed unused icon imports

import { ThumbsUp, Search, X, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const refunds = [
  {
    id: "REF-001",
    customer: "John Smith",
    business: "Burger House",
    amount: "£15.00",
    reason: "Queue was inaccurate",
    date: "May 10",
    status: "Pending",
  },
  {
    id: "REF-002",
    customer: "Sarah Lee",
    business: "Sky Bar",
    amount: "£20.00",
    reason: "Business was closed",
    date: "May 9",
    status: "Pending",
  },
  {
    id: "REF-003",
    customer: "Mike Brown",
    business: "Club Nova",
    amount: "£25.00",
    reason: "Pass didn't work",
    date: "May 8",
    status: "Pending",
  },
];

const articles = [
  {
    id: 1,
    category: "Hardware Troubleshooting",
    views: 142,
    title: "Door Tablet Pro & Optical Turret Hardware Setup Guide",
    description:
      "Sub-150ms QR code recognition setup in high-density, low-light venue environments with fallback LTE.",
    author: "Bradley Cooper",
    rating: 98,
  },
  {
    id: 2,
    category: "Standard Operating Procedures",
    views: 89,
    title: "Refund Approval Tier Matrix & Escalation Rules",
    description:
      "Four-tier refund governance framework for instant approvals, turnstile verification and CEO override desk.",
    author: "Siobhan Murphy",
    rating: 96,
  },
  {
    id: 3,
    category: "Incident Response Playbooks",
    views: 215,
    title: "Emergency Venue Overcrowding & Queue Freeze Protocol",
    description:
      "Critical incident action plan for queue capacity limits, emergency push alerts and venue pause triggers.",
    author: "Marcus Thorne",
    rating: 100,
  },
  {
    id: 4,
    category: "Customer FAQ",
    views: 74,
    title: "Customer Offline Barcode Redemption & Dynamic HMAC Tokens",
    description:
      "How customers present valid passes when mobile networks fail inside underground club venues.",
    author: "Osman Ali",
    rating: 94,
  },
];

export default function refundsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [userType, setUserType] = useState("all");
  const [showAddPanel, setShowAddPanel] = useState(false);
  const handleAdd = () => {
      toast.success("Added Successfully");
    }
  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Knowledge Base</h1>
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            onClick={() => setShowAddPanel(true)}
            className="bg-[#204A87] text-white hover:bg-[#204A87]/90"
          >
            New Article
          </Button>
        </div>

        {/* Table */}

        <div className="overflow-x-auto">
          <div className="grid min-w-[900px] grid-cols-3 gap-4 p-2">
            {articles.map((article) => (
              <div
                key={article.id}
                className="flex min-h-[205px] flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Card Content */}
                <div className="flex-1 p-5">
                  {/* Category + Views */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-[#e8f0fa] px-2.5 py-1 text-xs font-semibold text-[#315a8d]">
                      {article.category}
                    </span>

                    {/* <span className="font-mono text-xs text-slate-500">
                      {article.views} views
                    </span> */}
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-sm font-bold leading-5 text-slate-900">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-6 text-slate-500">
                    {article.description}
                  </p>
                </div>

                {/* Footer */}
                {/* <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#344d6c] text-[10px] font-bold text-white">
                      {article.author?.charAt(0)}
                    </div>

                    <span className="text-sm font-medium text-slate-500">
                      {article.author}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-semibold text-[#237a63]">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{article.rating}%</span>
                  </div>
                </div> */}
              </div>
            ))}
          </div>
        </div>

        <AddArticle
          open={showAddPanel}
          onClose={() => setShowAddPanel(false)}
          onAdd={handleAdd}
        />
      </div>
    </div>
  );
}






function AddArticle({ open, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Standard Operating Procedures",
    tags: "",
    content: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      return;
    }

    const article = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      id: Date.now(),
    };

    onAdd?.(article);

    setFormData({
      title: "",
      category: "Standard Operating Procedures",
      tags: "",
      content: "",
    });

    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Publish New Knowledge Article
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Document Standard Operating Procedures and hardware playbooks
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-4 px-6 py-6">
            {/* Article Title */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Article Title <span className="text-slate-700">*</span>
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. SOP-04: Turnstile Hardware Gateway Reboot Protocol"
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              />
            </div>

            {/* Category + Tags */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Category */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Category
                </label>

                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-10 text-sm text-slate-700 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  >
                    <option>Standard Operating Procedures</option>
                    <option>Hardware Playbooks</option>
                    <option>Technical Documentation</option>
                    <option>Troubleshooting Guides</option>
                    <option>Security Procedures</option>
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Tags (Comma Separated)
                </label>

                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="operations, protocol, sops"
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                />
              </div>
            </div>

            {/* Article Content */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Article Content (Markdown Supported){" "}
                <span className="text-slate-700">*</span>
              </label>

              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder={`# 1. Purpose

Describe procedural steps, validation checks, and emergency rollback...`}
                className="min-h-[180px] w-full resize-y rounded-lg border border-slate-300 px-3 py-3 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#294766] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1f3b58] focus:outline-none focus:ring-2 focus:ring-[#294766]/30"
            >
              <Check className="h-4 w-4" />
              Publish Article
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
