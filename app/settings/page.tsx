"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/AuthProvider";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function SettingsPage() {
  const { user } = useAuth();
  const userName = user?.email ? user.email.split('@')[0] : "";

  return (
    <ProtectedRoute>
      <PageContainer>
        <div className="mb-8">
          <h1 className="text-4xl font-black text-brand-nearblack tracking-tighter">Settings</h1>
          <p className="text-gray-500 font-medium">Manage your account preferences and security.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h3 className="text-lg font-black text-brand-nearblack mb-2 uppercase tracking-tight">Identity</h3>
            <p className="text-sm text-gray-400 font-medium">Update your profile display and account email.</p>
          </div>
          <Card className="md:col-span-2 space-y-8 bg-white/40 backdrop-blur-xl border-black/5 p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 rounded-[2rem] bg-brand-sand/50 border border-black/5 flex items-center justify-center text-brand-nearblack font-black text-2xl uppercase shadow-inner">
                {userName.charAt(0)}
              </div>
              <Button variant="secondary" size="sm" className="rounded-xl px-6">Change Avatar</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Display Name" defaultValue={userName} className="capitalize" />
              <Input label="Email Address" defaultValue={user?.email || ""} disabled />
            </div>
            <div className="flex justify-end">
              <Button className="px-10 rounded-xl shadow-xl shadow-black/5">Save Identity</Button>
            </div>
          </Card>

          <div className="w-full h-px bg-black/5 md:col-span-3" />

          <div className="md:col-span-1">
            <h3 className="text-lg font-black text-brand-nearblack mb-2 uppercase tracking-tight">Security</h3>
            <p className="text-sm text-gray-400 font-medium">Secure your account with a strong password.</p>
          </div>
          <Card className="md:col-span-2 space-y-6 bg-white/40 backdrop-blur-xl border-black/5 p-8 rounded-[2.5rem]">
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <div className="flex justify-end pt-4">
              <Button variant="secondary" className="px-8 rounded-xl">Revise Password</Button>
            </div>
          </Card>
        </div>
      </PageContainer>
    </ProtectedRoute>
  );
}
