"use client";

import { Card } from "@/components/ui/card";
import {
  Users,
  User,
  Gift,
  DollarSign,
  Eye,
  CarFront,
  Euro,
  CalendarDays,
  ListTodo,
  Ticket,
  PoundSterling,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserDetailsModal } from "@/components/user-details-modal";
import { Pill } from "@/lib/pill";
import { BusinessesDetailsModal } from "@/components/dashboard/businesses/businesses-details-modal";

const userOverviewData = [
  { month: "Jan", users: 600 },
  { month: "Feb", users: 650 },
  { month: "Mar", users: 700 },
  { month: "Apr", users: 720 },
  { month: "May", users: 740 },
  { month: "Jun", users: 770 },
  { month: "Jul", users: 800 },
  { month: "Aug", users: 820 },
  { month: "Sep", users: 840 },
  { month: "Oct", users: 860 },
  { month: "Nov", users: 880 },
  { month: "Dec", users: 900 },
];

const earningOverviewData = [
  { month: "Jan", earnings: 700 },
  { month: "Feb", earnings: 850 },
  { month: "Mar", earnings: 750 },
  { month: "Apr", earnings: 600 },
  { month: "May", earnings: 550 },
  { month: "Jun", earnings: 700 },
  { month: "Jul", earnings: 750 },
  { month: "Aug", earnings: 800 },
  { month: "Sep", earnings: 850 },
  { month: "Oct", earnings: 900 },
  { month: "Nov", earnings: 850 },
  { month: "Dec", earnings: 700 },
];
type Plan = "Pro" | "Basic";
const statusTone: Record<Status, "green" | "amber" | "red"> = {
  Active: "green",
  Pending: "amber",
  Suspended: "red",
};
const users = [
  {
    id: "b1",
    name: "Burger House",
    plan: "Pro",
    status: "Active",
    accuracy: 94,
    joined: "Jan 10, 2024",
    earnings: 1200,
    email: "owner@burgerhouse.com",
  },
  {
    id: "b2",
    name: "Sky Bar",
    plan: "Basic",
    status: "Pending",
    accuracy: null,
    joined: "May 8, 2024",
    earnings: 800,
    email: "owner@skybar.com",
  },
  {
    id: "b3",
    name: "Club Nova",
    plan: "Pro",
    status: "Active",
    accuracy: 88,
    joined: "Feb 3, 2024",
    earnings: 1500,
    email: "info@clubnova.com",
  },
  {
    id: "b4",
    name: "The Grill",
    plan: "Basic",
    status: "Suspended",
    accuracy: 61,
    joined: "Mar 15, 2024",
    earnings: 500,
    email: "manager@thegrill.com",
  },
  {
    id: "b5",
    name: "Rooftop Lounge",
    plan: "Pro",
    status: "Pending",
    accuracy: null,
    joined: "May 9, 2024",
    earnings: 1200,
    email: "hi@rooftoplounge.com",
  },
];

export default function OverviewPage() {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedUser, setSelectedUser] = useState<(typeof users)[0] | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: "accept" | "decline" | null;
    userId: number | null;
  }>({ type: null, userId: null });

  const StatCard = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: typeof Users;
    label: string;
    value: string;
  }) => (
    <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--secondary-text)] mb-2">{label}</p>
          <h3 className="text-2xl font-bold text-[var(--secondary-text)]">
            {value}
          </h3>
        </div>
        <Icon className="w-6 h-6 text-[var(--highlight)]" />
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={PoundSterling} label="Total revenue" value="£12223" />
        <StatCard icon={CalendarDays} label="Bookings" value="4567" />
        <StatCard icon={ListTodo} label="Pending" value="1222" />
        <StatCard icon={Ticket} label="Passes Sold Today" value="12334" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Overview Chart */}
        <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--secondary-text)]">
              Passes sold
            </h2>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-24 h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={userOverviewData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--highlight)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--highlight)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--secondary-bg)"
              />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="users"
                stroke="var(--highlight)"
                fillOpacity={1}
                fill="url(#colorUsers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Earning Overview Chart */}
        <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--secondary-text)]">
              Earning Overview
            </h2>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-24 h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={earningOverviewData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--secondary-bg)"
              />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="earnings"
                fill="var(--highlight)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Users Approvals Table */}
      <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
        <h2 className="text-lg font-semibold mb-2 text-[var(--secondary-text)]">
          Top businesses
        </h2>
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground">Business</TableHead>
                  <TableHead className="text-foreground">
                    {" "}
                    <TableHead className="text-foreground">Plan</TableHead>
                  </TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                  <TableHead className="text-foreground">Accuracy</TableHead>
                  <TableHead className="text-foreground">Joined</TableHead>
                  <TableHead className="text-foreground">Earning</TableHead>
                  <TableHead className="text-foreground">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {user.name}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      <Pill tone={user.plan === "Pro" ? "blue" : "grey"}>
                        {user.plan}
                      </Pill>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      <Pill tone={statusTone[user.status]}>{user.status}</Pill>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.accuracy != null ? `${user.accuracy}%` : "—"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.joined}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.earnings}
                    </TableCell>

                    <TableCell className="text-right">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setIsModalOpen(true);
                        }}
                        className="rounded-lg p-2 text-[#75B3FF] hover:bg-[#75B3FF]/10"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>

      {selectedUser && (
        <BusinessesDetailsModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedUser(null);
          }}
          user={{ ...selectedUser, isApproval: true }}
        />
      )}
    </div>
  );
}
