"use client";

// Removed unused icon imports

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { Pill } from "@/lib/pill";

const payments = [
  {
    id: "TXN-001",
    date: "May 10, 2024",
    biz: "Burger House",
    cust: "John Smith",
    amt: "£15.00",
    com: "£2.25",
    st: "Paid",
    t: "green" as const,
  },
  {
    id: "TXN-002",
    date: "May 10, 2024",
    biz: "Sky Bar",
    cust: "Sarah Lee",
    amt: "£20.00",
    com: "£3.00",
    st: "Paid",
    t: "green" as const,
  },
  {
    id: "TXN-003",
    date: "May 9, 2024",
    biz: "Club Nova",
    cust: "Mike Brown",
    amt: "£25.00",
    com: "£3.75",
    st: "Failed",
    t: "red" as const,
  },
  {
    id: "TXN-004",
    date: "May 9, 2024",
    biz: "Burger House",
    cust: "Emma Davis",
    amt: "£15.00",
    com: "£2.25",
    st: "Paid",
    t: "green" as const,
  },
  {
    id: "TXN-005",
    date: "May 8, 2024",
    biz: "The Grill",
    cust: "Tom Wilson",
    amt: "£18.00",
    com: "£2.70",
    st: "Refunded",
    t: "amber" as const,
  },
];

export default function paymentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [userType, setUserType] = useState("all");
  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Payments</h1>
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
            Create New payment
          </Button>
        </div> */}

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  {/* <TableHead className="text-foreground">ID</TableHead> */}
                  <TableHead className="text-foreground">Date</TableHead>
                  <TableHead className="text-foreground">Business</TableHead>
                  <TableHead className="text-foreground">Customer</TableHead>
                  <TableHead className="text-foreground">Amount</TableHead>
                  <TableHead className="text-foreground">Commission</TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {payment.date}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {payment.biz}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {payment.cust}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {payment.amt}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {payment.com}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      <Pill tone={payment.t}>{payment.st}</Pill>
                    </TableCell>
                    {/* <TableCell>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          payment.status === "Active"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : payment.status === "Completed"
                              ? "bg-[#2563EB]/10 text-[#2563EB]"
                              : payment.status === "Pending"
                                ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                                : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </TableCell> */}
                    {/* <TableCell className="text-sm text-foreground">
                      {payment.winner}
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
