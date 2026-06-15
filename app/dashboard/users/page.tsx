"use client";

import { useState } from "react";
import { Search, Eye, ChevronDown } from "lucide-react";
import { Header } from "@/components/header";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserDetailsModal } from "@/components/user-details-modal";
import { Pill } from "@/lib/pill";

const users = [
  {
    id: "u1",
    name: "John Smith",
    email: "john@email.com",
    joined: "Jan 2024",
    passes: false,
    points: 1250,
    status: "Active",
  },
  {
    id: "u2",
    name: "Sarah Lee",
    email: "sarah@email.com",
    joined: "Feb 2024",
    passes: true,
    points: 890,
    status: "Active",
  },
  {
    id: "u3",
    name: "Mike Brown",
    email: "mike@email.com",
    joined: "Mar 2024",
    passes: true,
    points: 320,
    status: "Blocked",
  },
  {
    id: "u4",
    name: "Emma Davis",
    email: "emma@email.com",
    joined: "Apr 2024",
    passes: false,
    points: 2100,
    status: "Active",
  },
  {
    id: "u5",
    name: "Tom Wilson",
    email: "tom@email.com",
    joined: "Apr 2024",
    passes: true,
    points: 80,
    status: "Active",
  },
];

export default function UserListPage() {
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
        <h1 className="text-xl font-bold">User Lists</h1>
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
                User Type
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All Users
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
                  <TableHead className="text-foreground">Name</TableHead>
                  <TableHead className="text-foreground">Email</TableHead>
                  <TableHead className="text-foreground">Joined</TableHead>
                  <TableHead className="text-foreground">Passes</TableHead>
                  <TableHead className="text-foreground">Type</TableHead>
                  <TableHead className="text-foreground">Point</TableHead>
                  <TableHead className="text-foreground">Actions</TableHead>
                  <TableHead className="text-foreground">status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedUsers.map((user, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {user.name}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.email}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.joined}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.passes ? "Yes" : "No"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.passes ? "Yes" : "No"}
                    </TableCell>

                    <TableCell className="text-sm text-foreground">
                      {user.points.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      <Pill tone={user.status === "Active" ? "green" : "red"}>
                        {user.status}
                      </Pill>
                    </TableCell>
                    <TableCell className="">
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
        <UserDetailsModal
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
