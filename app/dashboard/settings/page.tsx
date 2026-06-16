"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, CreditCard, Eye, EyeOff, Lock, Percent } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Zod schemas
const editProfileSchema = z.object({
  adminName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  avatar: z.any().optional(),
});

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-3">{children}</div>;
}

const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type EditProfileFormData = z.infer<typeof editProfileSchema>;
type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

const Profile = () => {
  const [activeTab, setActiveTab] = React.useState<
    "edit" | "password" | "subscriptions" | "commission"
  >("edit");
  const [commission, setCommission] = useState("15");
  const [prices, setPrices] = useState({ basic: "10", pro: "30" });
  const [avatarPreview, setAvatarPreview] = React.useState<string>(
    "/placeholder-logo.png",
  );
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Edit Profile Form
  const editProfileForm = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      adminName: "Ayomide Obi",
      email: "ayomideobi01@gmail.com",
    },
  });

  // Change Password Form
  const changePasswordForm = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Handle avatar upload
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      // Set form value
      editProfileForm.setValue("avatar", file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Edit Profile Submit
  const onEditProfileSubmit = (data: EditProfileFormData) => {
    console.log("Edit Profile Data:", data);
    // Here you would typically send this data to your API
    // Example: await updateProfile(data);
    alert("Profile updated successfully!");
  };

  // Change Password Submit
  const onChangePasswordSubmit = (data: ChangePasswordFormData) => {
    console.log("Change Password Data:", data);
    // Here you would typically send this data to your API
    // Example: await changePassword(data);
    alert("Password changed successfully!");
    changePasswordForm.reset();
  };

  return (
    <div className="max-w-2xl p-6 space-y-6">
      {/* Tab Buttons */}
      <div className="flex gap-2">
        <Button
          onClick={() => setActiveTab("edit")}
          className={cn(
            activeTab === "edit"
              ? "bg-[#75B3FF] text-white"
              : "bg-gray-200 hover:bg-gray-300 text-gray-700",
          )}
        >
          Edit Profile
        </Button>
        <Button
          onClick={() => setActiveTab("commission")}
          className={cn(
            activeTab === "commission"
              ? "bg-[#75B3FF] text-white"
              : "bg-gray-200 hover:bg-gray-300 text-gray-700",
          )}
        >
          Platform Commission
        </Button>
        <Button
          onClick={() => setActiveTab("subscriptions")}
          className={cn(
            activeTab === "subscriptions"
              ? "bg-[#75B3FF] text-white"
              : "bg-gray-200 hover:bg-gray-300 text-gray-700",
          )}
        >
          Subscription Prices
        </Button>
        <Button
          onClick={() => setActiveTab("password")}
          className={cn(
            activeTab === "password"
              ? "bg-[#75B3FF] text-white"
              : "bg-gray-200 hover:bg-gray-300 text-gray-700",
          )}
        >
          Change Password
        </Button>
      </div>

      {/* Edit Profile Tab */}
      {activeTab === "edit" && (
        <form
          onSubmit={editProfileForm.handleSubmit(onEditProfileSubmit)}
          className="space-y-6"
        >
          {/* Avatar Upload */}
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                <Image
                  src={avatarPreview}
                  alt="Avatar"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
              <button
                type="button"
                onClick={triggerFileInput}
                className="absolute bottom-0 right-0 bg-[#75B3FF]  text-white rounded-full p-1.5"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Admin Name */}
          <div className="space-y-2">
            <Label htmlFor="adminName">Admin Name</Label>
            <Input
              id="adminName"
              {...editProfileForm.register("adminName")}
              placeholder="Ayomide Obi"
              className="bg-card border-border"
            />
            {editProfileForm.formState.errors.adminName && (
              <p className="text-sm text-red-600">
                {editProfileForm.formState.errors.adminName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...editProfileForm.register("email")}
              placeholder="ayomideobi01@gmail.com"
              className="bg-card border-border"
            />
            {editProfileForm.formState.errors.email && (
              <p className="text-sm text-red-600">
                {editProfileForm.formState.errors.email.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-[#75B3FF] hover:bg-[#75B3FF]/90 text-white px-8"
            >
              Edit Profile
            </Button>
          </div>
        </form>
      )}
      {activeTab === "commission" && (
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-primary" />
                Platform Commission
              </CardTitle>

              <CardDescription>
                Applied to all pass sales platform-wide
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-sm font-medium">Commission rate</label>

                  <div className="flex items-center gap-2">
                    <div className="relative w-32">
                      <Input
                        value={commission}
                        onChange={(e) => setCommission(e.target.value)}
                        className="pr-8"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        %
                      </span>
                    </div>

                    <Button className="bg-[#75B3FF] hover:bg-[#75B3FF]/90">
                      Save
                    </Button>
                  </div>
                </div>

                <p className="text-xs text-yellow-600">
                  ⚠ Changing this affects all future transactions
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      {activeTab === "subscriptions" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Subscription Prices
            </CardTitle>

            <CardDescription>
              Manage monthly subscription pricing plans
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              {[
                ["Basic plan", "basic"],
                ["Pro plan", "pro"],
              ].map(([label, k]) => (
                <Row key={k}>
                  <label className="flex-1 text-sm font-medium">{label}</label>

                  <div className="relative w-28">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      £
                    </span>

                    <Input
                      className="pl-6"
                      value={(prices as any)[k]}
                      onChange={(e) =>
                        setPrices((p) => ({ ...p, [k]: e.target.value }))
                      }
                    />
                  </div>

                  <span className="w-14 text-sm text-muted-foreground">
                    /month
                  </span>
                </Row>
              ))}

              <div className="pt-2">
                <Button className="bg-[#75B3FF] hover:bg-[#75B3FF]/90">
                  Save Prices
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Change Password Tab */}
      {activeTab === "password" && (
        <form
          onSubmit={changePasswordForm.handleSubmit(onChangePasswordSubmit)}
          className="space-y-6"
        >
          {/* Current Password */}
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Enter Current password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                {...changePasswordForm.register("currentPassword")}
                placeholder="Enter your current password"
                className="bg-card border-border pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showCurrentPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {changePasswordForm.formState.errors.currentPassword && (
              <p className="text-sm text-red-600">
                {changePasswordForm.formState.errors.currentPassword.message}
              </p>
            )}
          </div>

          {/* New Password */}
          <div className="space-y-2">
            <Label htmlFor="newPassword">New password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                {...changePasswordForm.register("newPassword")}
                placeholder="Enter your new password"
                className="bg-card border-border pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showNewPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {changePasswordForm.formState.errors.newPassword && (
              <p className="text-sm text-red-600">
                {changePasswordForm.formState.errors.newPassword.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                {...changePasswordForm.register("confirmPassword")}
                placeholder="Enter your new password"
                className="bg-card border-border pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {changePasswordForm.formState.errors.confirmPassword && (
              <p className="text-sm text-red-600">
                {changePasswordForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-[#75B3FF] hover:bg-[#75B3FF]/90 px-8"
            >
              Change Password
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
