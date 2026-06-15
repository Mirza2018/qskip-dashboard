"use client";

import { ChevronDown, Eye, Search } from "lucide-react";
import { useState } from "react";

import { BusinessesDetailsModal } from "@/components/dashboard/businesses/businesses-details-modal";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pill } from "@/lib/pill";
import { BusinessesApprovalDetailsModal } from "@/components/dashboard/businesses/businesses-approval-details-modal";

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

type Status = "Active" | "Pending" | "Suspended";
type Plan = "Pro" | "Basic";
const statusTone: Record<Status, "green" | "amber" | "red"> = {
  Active: "green",
  Pending: "amber",
  Suspended: "red",
};

export default function BunessApprovalsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [userType, setUserType] = useState("all");
  const [selectedUser, setSelectedUser] = useState<(typeof users)[0] | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = userType === "all" || user.type === userType;
    return matchesSearch && matchesType;
  });

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  return (
    <div>
      {/* <Header title="User List" /> */}

      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Businesses Pendings</h1>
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 bg-transparent"
              >
                Bussiness Type
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All Bussiness
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Free")}>
                Free
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Pro")}>
                Pro
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Table */}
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
                  {/* <TableHead className="text-foreground">Status</TableHead> */}
                  {/* <TableHead className="text-foreground">Accuracy</TableHead> */}
                  <TableHead className="text-foreground">Applied</TableHead>
                  {/* <TableHead className="text-foreground">Earning</TableHead> */}
                  <TableHead className="text-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedUsers.map((user, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {user.name}
                    </TableCell>
                    {/* <TableCell className="text-sm text-foreground">
                      <Pill tone={user.plan === "Pro" ? "blue" : "grey"}>
                        {user.plan}
                      </Pill>
                    </TableCell> */}
                    <TableCell className="text-sm text-foreground">
                      <Pill tone={statusTone[user.status]}>{user.status}</Pill>
                    </TableCell>
                    {/* <TableCell className="text-sm text-foreground">
                      {user.accuracy != null ? `${user.accuracy}%` : "—"}
                    </TableCell> */}
                    <TableCell className="text-sm text-foreground">
                      {user.joined}
                    </TableCell>
                    {/* <TableCell className="text-sm text-foreground">
                      {user.earnings}
                    </TableCell> */}

                    <TableCell className="">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setIsModalOpen(true);
                          }}
                          className="rounded-lg p-2 text-[#75B3FF] hover:bg-[#75B3FF]/10"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Rows per page
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    {rowsPerPage}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem onClick={() => setRowsPerPage(8)}>
                    8
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRowsPerPage(12)}>
                    12
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRowsPerPage(24)}>
                    24
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  {"<<"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  {"<"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {">"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                >
                  {">>"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <BusinessesApprovalDetailsModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedUser(null);
          }}
          user={selectedUser}
        />
      )}
    </div>
  );
}
