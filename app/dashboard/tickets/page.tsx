"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, Clock3, Search } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type TicketStatus = "open" | "pending" | "resolved";

type TicketPriority = "Emergency" | "Urgent" | "High" | "Normal" | "Low";

interface Ticket {
  id: string;
  subject: string;
  customer: string;
  venue: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
}

const initialTickets: Ticket[] = [
  {
    id: "TCK-8821",
    subject: "Scanner failing to validate pass token at Millbank terminal",
    customer: "James Sterling",
    venue: "Sky Bar London",
    category: "Sensor Offline",
    priority: "Emergency",
    status: "open",
  },
  {
    id: "TCK-8822",
    subject: "Double charge for Fabric London VIP FastTrack",
    customer: "Callum O'Connor",
    venue: "Fabric London",
    category: "Payment & Billing",
    priority: "Urgent",
    status: "open",
  },
  {
    id: "TCK-8823",
    subject: "Door bouncer refused FastTrack queue entry at Club Nova",
    customer: "Chloe Henderson",
    venue: "Club Nova",
    category: "Venue Door Dispute",
    priority: "High",
    status: "pending",
  },
  {
    id: "TCK-8824",
    subject: "Pass QR code brightness dimming on iOS dark mode",
    customer: "Marcus Miller",
    venue: "Q Skip App",
    category: "Technical Bug",
    priority: "Normal",
    status: "resolved",
  },
  {
    id: "TCK-8825",
    subject: "Request for VAT invoice breakdown for July passes",
    customer: "Acme London Events",
    venue: "Q Skip B2B",
    category: "Payment & Billing",
    priority: "Low",
    status: "open",
  },
];

const statusConfig: Record<
  TicketStatus,
  {
    label: string;
    className: string;
  }
> = {
  open: {
    label: "Open",
    className: "bg-orange-50 text-orange-700",
  },
  pending: {
    label: "Pending",
    className: "bg-blue-50 text-blue-700",
  },
  resolved: {
    label: "Resolved",
    className: "bg-emerald-50 text-emerald-700",
  },
};

const priorityConfig: Record<TicketPriority, string> = {
  Emergency: "bg-red-50 text-red-700",
  Urgent: "bg-orange-50 text-orange-700",
  High: "bg-orange-50 text-orange-600",
  Normal: "bg-blue-50 text-blue-700",
  Low: "bg-slate-100 text-slate-600",
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTickets = useMemo(() => {
    const query = searchQuery.toLowerCase();

    return tickets.filter((ticket) => {
      return (
        ticket.id.toLowerCase().includes(query) ||
        ticket.subject.toLowerCase().includes(query) ||
        ticket.customer.toLowerCase().includes(query) ||
        ticket.venue.toLowerCase().includes(query) ||
        ticket.category.toLowerCase().includes(query) ||
        ticket.status.toLowerCase().includes(query)
      );
    });
  }, [tickets, searchQuery]);

  const handleStatusChange = (ticketId: string, newStatus: TicketStatus) => {
    setTickets((previousTickets) =>
      previousTickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              status: newStatus,
            }
          : ticket,
      ),
    );

    toast.success("Ticket status updated", {
      description: `${ticketId} is now ${statusConfig[newStatus].label}.`,
    });
  };

  return (
    <div className="space-y-6 p-2">
      <h1 className="text-xl font-bold text-slate-900">Tickets</h1>

      {/* Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border bg-slate-50 hover:bg-slate-50">
                <TableHead className="min-w-[80px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Case ID
                </TableHead>

                <TableHead className="min-w-[300px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Subject
                </TableHead>

                <TableHead className="min-w-[135px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Customer / Venue
                </TableHead>

                <TableHead className="min-w-[120px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Category
                </TableHead>

                <TableHead className="min-w-[100px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Priority
                </TableHead>

                <TableHead className="min-w-[110px] text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </TableHead>

                <TableHead className="min-w-[130px] text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => (
                  <TableRow
                    key={ticket.id}
                    className="border-slate-200 hover:bg-slate-50/70"
                  >
                    {/* Case ID */}
                    <TableCell className="font-mono text-xs font-medium text-slate-700">
                      {ticket.id}
                    </TableCell>

                    {/* Subject */}
                    <TableCell>
                      <p
                        className="max-w-[300px] truncate text-sm font-medium text-slate-800"
                        title={ticket.subject}
                      >
                        {ticket.subject}
                      </p>
                    </TableCell>

                    {/* Customer / Venue */}
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {ticket.customer}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {ticket.venue}
                        </p>
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <p className="max-w-[120px] text-sm text-slate-600">
                        {ticket.category}
                      </p>
                    </TableCell>

                    {/* Priority */}
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${priorityConfig[ticket.priority]}`}
                      >
                        {ticket.priority}
                      </span>
                    </TableCell>

                    {/* Current Status */}
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusConfig[ticket.status].className}`}
                      >
                        {statusConfig[ticket.status].label}
                      </span>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="relative inline-flex">
                        <select
                          value={ticket.status}
                          onChange={(e) =>
                            handleStatusChange(
                              ticket.id,
                              e.target.value as TicketStatus,
                            )
                          }
                          className="h-9 cursor-pointer appearance-none rounded-md border border-slate-200 bg-white py-1 pl-3 pr-9 text-xs font-medium text-slate-700 outline-none transition hover:bg-slate-50 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        >
                          <option value="open">Open</option>
                          <option value="pending">Pending</option>
                          <option value="resolved">Resolved</option>
                        </select>

                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-32 text-center text-sm text-muted-foreground"
                  >
                    No tickets found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
