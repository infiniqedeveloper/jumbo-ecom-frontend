"use client";

import PageBreadcrumb from "@/components/common/page-breadcrumb";
import PageTitle from "@/components/common/page-title";

import NewRoleButton from "./new-role-button";

interface IProps {
  onAddRole: () => void;
}

export default function RolesHeader({ onAddRole }: IProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <PageBreadcrumb items={[{ label: "Roles" }]} />
        <PageTitle
          className="mt-2"
          title="Roles"
          description="Manage the roles that can be assigned to users."
        />
      </div>
      <NewRoleButton onClick={onAddRole} />
    </div>
  );
}
