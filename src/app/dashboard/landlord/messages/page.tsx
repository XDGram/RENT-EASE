import { Suspense } from "react";
import { Messages } from "@/components/dashboard/Messages";
import { PageHeader } from "@/components/dashboard/ui";

export default function LandlordMessages() {
  return (
    <>
      <PageHeader title={<>Messages</>} subtitle="Conversations with applicants and tenants. Replies in this demo are simulated." />
      <Suspense>
        <Messages role="landlord" />
      </Suspense>
    </>
  );
}
