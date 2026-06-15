"use client";

import { Button } from "@/components/ui/button";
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
import { useState } from "react";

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

export default function refundsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [userType, setUserType] = useState("all");
  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Refunds</h1>
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* <div className="relative flex-1 md:max-w-md">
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
          </div> */}

          {/* <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 bg-transparent"
              >
                Status
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Active")}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Completed")}>
                Completed
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Pending")}>
                Pending
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu> */}
        </div>
        {/* <div className="flex justify-end">
          <Button className="bg-[#204A87] text-white hover:bg-[#204A87]/90">
            Create New refund
          </Button>
        </div> */}

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  {/* <TableHead className="text-foreground">ID</TableHead> */}
                  <TableHead className="text-foreground">Customer</TableHead>
                  <TableHead className="text-foreground">Business</TableHead>
                  <TableHead className="text-foreground">Amount</TableHead>
                  <TableHead className="text-foreground">Reason</TableHead>
                  <TableHead className="text-foreground">Date</TableHead>
                  <TableHead className="text-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refunds.map((refund, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {refund.customer}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.business}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.amount}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.reason}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {refund.date}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      <div className="flex justify-end gap-1.5">
                        <Button
                          className="bg-[#75B3FF]  text-white hover:bg-[#75B3FF]/90"
                          size="sm"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-destructive/40 text-destructive hover:bg-destructive/5"
                        >
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                    {/* <TableCell>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          refund.status === "Active"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : refund.status === "Completed"
                              ? "bg-[#2563EB]/10 text-[#2563EB]"
                              : refund.status === "Pending"
                                ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                                : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                        }`}
                      >
                        {refund.status}
                      </span>
                    </TableCell> */}
                    {/* <TableCell className="text-sm text-foreground">
                      {refund.winner}
                    </TableCell> */}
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
