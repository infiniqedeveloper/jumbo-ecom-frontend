"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewUserButton from "./new-user-button";

interface IProps {
  onAddUser: () => void;
}

export default function UsersHeader({ onAddUser }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "Users" }]} />
        <PageTitle
          className="mt-2"
          title="Users"
          description="Manage people who can sign in to the app."
        />
      </div>
      <NewUserButton onClick={onAddUser} />
    </div>
  );
}
