import { getApiHealth } from "@/lib/api";

export default async function BackendStatus() {
  const result = await getApiHealth()
    .then((health) => ({
      status: "connected" as const,
      health,
    }))
    .catch(() => ({
      status: "unavailable" as const,
    }));

  if (result.status === "unavailable") {
    return (
      <div>
        <span>● Backend Unavailable</span>
        <p>Unable to connect to Django API.</p>
      </div>
    );
  }

  return (
    <div>
      <span>● Backend Connected</span>
      <p>Service: {result.health.service}</p>
      <p>Status: {result.health.status}</p>
    </div>
  );
}
