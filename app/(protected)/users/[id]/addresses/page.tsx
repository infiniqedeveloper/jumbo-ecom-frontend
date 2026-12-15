import UserAddresses from "@/modules/users/user-addresses";

export default async function UserAddressesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <UserAddresses userId={id} />;
}
