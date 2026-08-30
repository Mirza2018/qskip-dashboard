"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// Removed unused icon imports

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pill } from "@/lib/pill";
import { Search } from "lucide-react";
import { useState } from "react";

const refunds = [
  {
    id: "REF-001",
    timestamp: "2026-08-22 20:31:14",
    perform: "Osman Ali",
    type: "edit",
    work: "Approved High-Tier Refund",
  },
  {
    id: "REF-002",
    timestamp: "2026-08-23 19:31:14",
    perform: "John Smith",
    type: "create",
    work: "Resolved Customer Ticket",
  },
  {
    id: "REF-003",
    timestamp: "2026-08-25 23:31:14",
    perform: "Marcus Thorne",
    type: "delete",
    work: "Created Shift Handover Note",
  },
  {
    id: "REF-004",
    timestamp: "2026-08-27 22:31:14",
    perform: "Marcus Thorne",
    type: "delete",
    work: "Created Shift Handover Note",
  },
  {
    id: "REF-005",
    timestamp: "2026-08-27 15:31:14",
    perform: "Eleanor Vance",
    type: "delete",
    work: "Suspended Sensor Device Telemetry",
  },
];

export default function refundsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [userType, setUserType] = useState("all");
  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Activity Log</h1>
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

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  {/* <TableHead className="text-foreground">ID</TableHead> */}
                  <TableHead className="text-foreground">Timestamp</TableHead>
                  <TableHead className="text-foreground">
                    Performed by
                  </TableHead>
                  <TableHead className="text-foreground">Type</TableHead>
                  <TableHead className="text-foreground">
                    Action Taken
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refunds.map((refund, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {refund.timestamp}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.perform}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.type}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.work}
                    </TableCell>

                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
