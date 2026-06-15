"use client";

import { useState } from "react";
import { X, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface UserDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: number;
    name: string;
    email: string;
    country: string;
    state: string;
    province: string;
    isBanned?: boolean;
    isApproval?: boolean;
    documents?: Array<{
      name: string;
      file: string;
      size: string;
      date: string;
    }>;
  };
}

export function BusinessesApprovalDetailsModal({
  isOpen,
  onClose,
  user,
}: UserDetailsModalProps) {
  const [showBanConfirm, setShowBanConfirm] = useState(false);
  const [showUnbanConfirm, setShowUnbanConfirm] = useState(false);
  const [showAcceptConfirm, setShowAcceptConfirm] = useState(false);
  const [showDeclineConfirm, setShowDeclineConfirm] = useState(false);
  const [isBanned, setIsBanned] = useState(user.isBanned || false);

  const handleBan = () => {
    setIsBanned(true);
    setShowBanConfirm(false);
  };

  const handleUnban = () => {
    setIsBanned(false);
    setShowUnbanConfirm(false);
  };

  const handleAccept = () => {
    setShowAcceptConfirm(false);
    onClose();
  };

  const handleDecline = () => {
    setShowDeclineConfirm(false);
    onClose();
  };

  const isApprovalModal = user.status == "active";

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                alt={user.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="text-2xl font-bold text-[#204A87]">
                {user.name}
              </span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground">
                Basic Information
              </h3>
              <div className="space-y-3  pb-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Business
                  </span>
                  <span className="text-sm text-foreground">{user.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Email
                  </span>
                  <span className="text-sm text-foreground">{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Plan
                  </span>
                  <span className="text-sm text-foreground">{user.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Category
                  </span>
                  <span className="text-sm text-foreground">Restaurants</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Bio
                  </span>
                  <span className="text-sm text-foreground">Hi</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Address
                  </span>
                  <span className="text-sm text-foreground">Tokyo , Japan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Joined
                  </span>
                  <span className="text-sm text-foreground">{user.joined}</span>
                </div>
              </div>
            </div>

            {/* 
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground">
                Sensor Information
              </h3>
              <div className="space-y-3 border-b border-border pb-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Sensor ID
                  </span>
                  <span className="text-sm text-foreground">SNS-002</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Status
                  </span>
                  <span className="text-sm text-foreground">Online</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Install date
                  </span>
                  <span className="text-sm text-foreground">Jun 5, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Last active
                  </span>
                  <span className="text-sm text-foreground">Last active</span>
                </div>
              </div>
            </div> */}

            {/* 
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground">
                DOCUMENTS
              </h3>
              <div className="space-y-3">
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F5F5]">
                        <span className="text-sm font-bold text-[#204A87]">
                          📄
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Business Document 1
                        </p>
                        <p className="text-xs text-muted-foreground">
                          cac_certificate.pdf • 2.4
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Uploaded 2024-01-10
                        </p>
                      </div>
                    </div>
                    <button className="rounded-lg p-2 text-[#75B3FF] hover:bg-[#75B3FF]/10">
                      <Download className="h-5 w-5" />
                    </button>
                  </div>
                </div>

              
              </div>
            </div>
             */}
            <div className="flex justify-center items-center gap-5">
              <Button
                onClick={onClose}
                className="text-[#75B3FF] hover:bg-[#75B3FF]/10 "
                size="lg"
              >
                Approve
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                size="lg"
                className="border-destructive/40 text-destructive hover:bg-destructive/5"
              >
                Reject
              </Button>
            </div>

            {/* Action Buttons */}

            {/* 
            {isApprovalModal ? (
              <div className="flex gap-3">
                <Button
                  onClick={() => setShowAcceptConfirm(true)}
                  className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                >
                  Accept
                </Button>
                <Button
                  onClick={() => setShowDeclineConfirm(true)}
                  className="flex-1 bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
                >
                  Decline
                </Button>
              </div>
            ) : (
              <div className="flex gap-3">
                {isBanned ? (
                  <Button
                    onClick={() => setShowUnbanConfirm(true)}
                    className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                  >
                    Unban Business
                  </Button>
                ) : (
                  <Button
                    onClick={() => setShowBanConfirm(true)}
                    className="flex-1 bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
                  >
                    Ban Business
                  </Button>
                )}
              </div>
            )}
 */}
          </div>
        </DialogContent>
      </Dialog>

      {/* Ban Confirmation Dialog */}
      <AlertDialog open={showBanConfirm} onOpenChange={setShowBanConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to ban this Business?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBan}
              className="bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
            >
              Yes
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* Unban Confirmation Dialog */}
      <AlertDialog open={showUnbanConfirm} onOpenChange={setShowUnbanConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to unban this Business?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleUnban}
              className="bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
            >
              Yes
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* Accept Confirmation Dialog */}
      <AlertDialog open={showAcceptConfirm} onOpenChange={setShowAcceptConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure to Accept this Business?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAccept}
              className="bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
            >
              Yes
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      {/* Decline Confirmation Dialog */}
      <AlertDialog
        open={showDeclineConfirm}
        onOpenChange={setShowDeclineConfirm}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure to Decline this user?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDecline}
              className="bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
            >
              Yes
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
