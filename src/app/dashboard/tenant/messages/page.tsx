import { Suspense } from "react";
import { Messages } from "@/components/dashboard/Messages";
import { PageHeader } from "@/components/dashboard/ui";

export default function TenantMessages() {
  return (
    <>
      <PageHeader title={<>Messages</>} subtitle="Chat directly with your landlords. Replies in this demo are simulated." />
      <Suspense>
        <Messages role="tenant" />
      </Suspense>
    </>
  );
}
