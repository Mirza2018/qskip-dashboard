"use client";
import { useState } from "react";
import {
  Search,
  Eye,
  ChevronDown,
  X,
  Plus,
  Mail,
  Phone,
  Briefcase,
  AtSign,
  Calendar,
  Clock,
  ShieldCheck,
  Check,
  Dot,
} from "lucide-react";

const ROLE_STYLES = {
  "Super Admin": "text-[#7C3AED] bg-[#7C3AED]/10",
  Admin: "text-[#204A87] bg-[#204A87]/10",
  Manager: "text-[#4F46E5] bg-[#4F46E5]/10",
  Staff: "text-[#475569] bg-[#475569]/10",
  Custom: "text-[#B45309] bg-[#B45309]/10",
};

const ROLE_OPTIONS = [
  {
    value: "Admin",
    label: "Admin",
    desc: "Broad access with some safeguards on destructive operations",
  },
  {
    value: "Manager",
    label: "Manager",
    desc: "Team management with read/write access for their area",
  },
  {
    value: "Staff",
    label: "Staff",
    desc: "View-only access to assigned modules",
  },
  {
    value: "Custom",
    label: "Custom",
    desc: "Manually configure each permission below",
  },
];

const MODULES = [
  "Dashboard",
  "Users",
  "Customers",
  "Orders",
  "Inventory",
  "Products",
  "Suppliers",
  "Reports",
  "Finance",
];

const ACCESS_LEVELS = ["None", "View", "Edit"];

const initials = (name) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const avatarColor = (name) => {
  const palette = [
    "bg-[#F97066] text-white",
    "bg-[#10B981] text-white",
    "bg-[#6366F1] text-white",
    "bg-[#F59E0B] text-white",
    "bg-[#0EA5E9] text-white",
    "bg-[#8B5CF6] text-white",
    "bg-[#EC4899] text-white",
    "bg-[#EAB308] text-white",
  ];
  const idx = name.charCodeAt(0) % palette.length;
  return palette[idx];
};

const defaultCustomPerms = () =>
  Object.fromEntries(MODULES.map((m) => [m, "None"]));

const initialMembers = [
  {
    id: "m1",
    name: "Sarah Chen",
    email: "sarah.chen@acme.com",
    phone: "+1 (555) 214-9081",
    jobTitle: "Head of Engineering",
    username: "sarah.chen",
    department: "Engineering",
    role: "Super Admin",
    status: "Active",
    joined: "Jan 2023",
    lastLogin: "2 min ago",
  },
  {
    id: "m2",
    name: "Marcus Williams",
    email: "m.williams@acme.com",
    phone: "+1 (555) 402-7734",
    jobTitle: "Operations Lead",
    username: "m.williams",
    department: "Operations",
    role: "Admin",
    status: "Active",
    joined: "Mar 2023",
    lastLogin: "1 hr ago",
  },
  {
    id: "m3",
    name: "Priya Patel",
    email: "priya.p@acme.com",
    phone: "+1 (555) 908-1123",
    jobTitle: "Finance Manager",
    username: "priya.p",
    department: "Finance",
    role: "Manager",
    status: "Active",
    joined: "Jun 2023",
    lastLogin: "3 hrs ago",
  },
  {
    id: "m4",
    name: "James Okonkwo",
    email: "j.okonkwo@acme.com",
    phone: "+1 (555) 665-2290",
    jobTitle: "Sales Manager",
    username: "j.okonkwo",
    department: "Sales",
    role: "Manager",
    status: "Active",
    joined: "Aug 2023",
    lastLogin: "Yesterday",
  },
  {
    id: "m5",
    name: "Elena Vasquez",
    email: "elena.v@acme.com",
    phone: "+1 (555) 331-8845",
    jobTitle: "Support Specialist",
    username: "elena.v",
    department: "Support",
    role: "Staff",
    status: "Active",
    joined: "Oct 2023",
    lastLogin: "2 days ago",
  },
  {
    id: "m6",
    name: "David Kim",
    email: "d.kim@acme.com",
    phone: "+1 (555) 774-0021",
    jobTitle: "Logistics Coordinator",
    username: "d.kim",
    department: "Logistics",
    role: "Staff",
    status: "Blocked",
    joined: "Nov 2023",
    lastLogin: "5 days ago",
  },
  {
    id: "m7",
    name: "Aisha Osei",
    email: "a.osei@acme.com",
    phone: "+1 (555) 220-6613",
    jobTitle: "HR Business Partner",
    username: "a.osei",
    department: "HR",
    role: "Admin",
    status: "Active",
    joined: "Jan 2024",
    lastLogin: "30 min ago",
  },
  {
    id: "m8",
    name: "Tom Bradley",
    email: "t.bradley@acme.com",
    phone: "+1 (555) 550-3392",
    jobTitle: "IT Systems Analyst",
    username: "t.bradley",
    department: "IT",
    role: "Custom",
    status: "Active",
    joined: "Feb 2024",
    lastLogin: "1 day ago",
    customPermissions: {
      ...defaultCustomPerms(),
      Dashboard: "View",
      Inventory: "Edit",
      Suppliers: "Edit",
    },
  },
];

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-[#204A87]" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? "-translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function StepBadge({ n }) {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#204A87] text-xs font-semibold text-white">
      {n}
    </span>
  );
}

function AddMemberPanel({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    jobTitle: "",
    username: "",
    sendInvite: true,
    active: true,
    role: "Staff",
    customPermissions: defaultCustomPerms(),
  });
  const [errors, setErrors] = useState({});

  if (!open) return null;

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const setPerm = (mod, level) =>
    setForm((f) => ({
      ...f,
      customPermissions: { ...f.customPermissions, [mod]: level },
    }));

  const handleSubmit = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required";
    if (!form.email.trim()) nextErrors.email = "Email address is required";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    onAdd({
      id: `m${Date.now()}`,
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      jobTitle: form.jobTitle,
      username: form.username || form.email.split("@")[0],
      department: form.jobTitle || "—",
      role: form.role,
      status: form.active ? "Active" : "Blocked",
      joined: "Just now",
      lastLogin: "Never",
      ...(form.role === "Custom"
        ? { customPermissions: form.customPermissions }
        : {}),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Add New Member
            </h2>
            <p className="text-sm text-slate-500">
              Create a staff account and configure access
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Step 1 */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <StepBadge n={1} />
              <h3 className="text-sm font-bold text-slate-900">
                Basic Information
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                  placeholder="e.g. Sarah Chen"
                  className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30 ${
                    errors.fullName ? "border-red-400" : "border-slate-300"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
                )}
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="sarah@company.com"
                  className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30 ${
                    errors.email ? "border-red-400" : "border-slate-300"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Phone Number <span className="text-slate-400">optional</span>
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Job Title <span className="text-slate-400">optional</span>
                </label>
                <input
                  value={form.jobTitle}
                  onChange={(e) => set("jobTitle", e.target.value)}
                  placeholder="e.g. Operations Manager"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30"
                />
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <StepBadge n={2} />
              <h3 className="text-sm font-bold text-slate-900">Account</h3>
            </div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Username <span className="text-slate-400">optional</span>
            </label>
            <input
              value={form.username}
              onChange={(e) => set("username", e.target.value)}
              placeholder="Auto-generated from email"
              className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30"
            />

            <div className="mb-3 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Send Invite Email
                </p>
                <p className="text-xs text-slate-500">
                  User sets their own password via email link
                </p>
              </div>
              <Toggle
                checked={form.sendInvite}
                onChange={(v) => set("sendInvite", v)}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Account Status
                </p>
                <p className="text-xs text-slate-500">
                  Account is active and accessible
                </p>
              </div>
              <Toggle
                checked={form.active}
                onChange={(v) => set("active", v)}
              />
            </div>
          </div>

          {/* Step 3 */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <StepBadge n={3} />
              <h3 className="text-sm font-bold text-slate-900">Role</h3>
            </div>
            <div className="space-y-2">
              {ROLE_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors ${
                    form.role === opt.value
                      ? "border-[#204A87] bg-[#204A87]/5"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    className="mt-1 accent-[#204A87]"
                    checked={form.role === opt.value}
                    onChange={() => set("role", opt.value)}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {opt.label}
                    </p>
                    <p className="text-xs text-slate-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {form.role === "Custom" && (
              <div className="mt-4 space-y-1 rounded-lg border border-slate-200 p-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Module access
                </p>
                {MODULES.map((mod) => (
                  <div
                    key={mod}
                    className="flex items-center justify-between py-1.5"
                  >
                    <span className="text-sm text-slate-700">{mod}</span>
                    <div className="flex gap-1">
                      {ACCESS_LEVELS.map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setPerm(mod, level)}
                          className={`rounded-md px-2 py-1 text-xs font-medium ${
                            form.customPermissions[mod] === level
                              ? "bg-[#204A87] text-white"
                              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-1.5 rounded-lg bg-[#204A87] px-4 py-2 text-sm font-semibold text-white hover:bg-[#204A87]/90"
          >
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        </div>
      </div>
    </div>
  );
}

function ViewDetailsModal({ member, onClose, onToggleStatus }) {
  if (!member) return null;
  const isBlocked = member.status === "Blocked";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${avatarColor(
                member.name,
              )}`}
            >
              {initials(member.name)}
            </div>
            <div>
              <p className="text-base font-bold text-[#204A87]">
                {member.name}
              </p>
              <span
                className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                  ROLE_STYLES[member.role] || "text-slate-600 bg-slate-100"
                }`}
              >
                {member.role}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-6 overflow-y-auto px-6 py-5">
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
              Basic Information
            </h3>
            <div className="space-y-2.5 border-b border-slate-200 pb-4">
              <Row icon={Mail} label="Email" value={member.email} />
              <Row icon={Phone} label="Phone" value={member.phone || "—"} />
              <Row
                icon={Briefcase}
                label="Job Title"
                value={member.jobTitle || "—"}
              />
              <Row
                icon={AtSign}
                label="Username"
                value={member.username || "—"}
              />
              <Row label="Department" value={member.department} />
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
              Account
            </h3>
            <div className="space-y-2.5 border-b border-slate-200 pb-4">
              <Row icon={Calendar} label="Joined" value={member.joined} />
              <Row icon={Clock} label="Last Login" value={member.lastLogin} />
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
                  Account Status
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    isBlocked
                      ? "bg-red-500/10 text-red-500"
                      : "bg-green-500/10 text-green-600"
                  }`}
                >
                  {member.status}
                </span>
              </div>
            </div>
          </div>

          {member.role === "Custom" && member.customPermissions && (
            <div>
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5" />
                Module Access
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {MODULES.map((mod) => {
                  const level = member.customPermissions[mod] || "None";
                  return (
                    <div
                      key={mod}
                      className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-1.5"
                    >
                      <span className="text-sm text-slate-700">{mod}</span>
                      <span
                        className={`flex items-center gap-1 text-xs font-medium ${
                          level === "None"
                            ? "text-slate-400"
                            : level === "View"
                              ? "text-slate-600"
                              : "text-[#204A87]"
                        }`}
                      >
                        {level !== "None" && <Check className="h-3 w-3" />}
                        {level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 border-t border-slate-200 px-6 py-4">
          {isBlocked ? (
            <button
              onClick={() => onToggleStatus(member.id)}
              className="flex-1 rounded-lg bg-[#22C55E] py-2 text-sm font-semibold text-white hover:bg-[#22C55E]/90"
            >
              Unban User
            </button>
          ) : (
            <button
              onClick={() => onToggleStatus(member.id)}
              className="flex-1 rounded-lg bg-[#F64A56] py-2 text-sm font-semibold text-white hover:bg-[#F64A56]/90"
            >
              Ban User
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </span>
      <span className="text-sm font-medium text-slate-800">{value}</span>
    </div>
  );
}

export default function PermissionsPage() {
  const [members, setMembers] = useState(initialMembers);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [viewingMember, setViewingMember] = useState(null);

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleAdd = (member) => setMembers((prev) => [...prev, member]);

  const handleToggleStatus = (id) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "Active" ? "Blocked" : "Active" }
          : m,
      ),
    );
    setViewingMember(null);
  };

  return (
    <div className="min-h-screen  p-6">
      <div className=" space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Permissions</h1>
            <p className="text-sm text-slate-500">
              Manage staff accounts, roles, and access control
            </p>
          </div>
          <button
            onClick={() => setShowAddPanel(true)}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#204A87] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#204A87]/90"
          >
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#204A87]/30"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60">
                {[
                  "Name",
                  "Email",
                  "Role",
                  "Department",
                  "Last Login",
                  "Joined",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr
                  key={m.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${avatarColor(
                          m.name,
                        )}`}
                      >
                        {initials(m.name)}
                      </div>
                      <span className="text-sm font-medium text-slate-800">
                        {m.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {m.email}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                        ROLE_STYLES[m.role] || "text-slate-600 bg-slate-100"
                      }`}
                    >
                      {m.role}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {m.department}
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    <div
                      className={`px-2 pe-4 w-fit  rounded-lg flex items-center
                          ${
                            m.status === "Active"
                              ? "text-green-500 bg-green-500/10"
                              : "text-red-500 bg-red-500/10"
                          }
                        `}
                    >
                      <Dot className="text-white" size={30} />

                      {m.status}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {m.lastLogin}
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {m.joined}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => setViewingMember(m)}
                      className="rounded-lg p-2 text-[#204A87] hover:bg-[#204A87]/10"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="border-t border-slate-200 px-5 py-3 text-sm text-slate-500">
            Showing {filtered.length} of {members.length} members
          </div>
        </div>
      </div>

      <AddMemberPanel
        open={showAddPanel}
        onClose={() => setShowAddPanel(false)}
        onAdd={handleAdd}
      />

      <ViewDetailsModal
        member={viewingMember}
        onClose={() => setViewingMember(null)}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}
