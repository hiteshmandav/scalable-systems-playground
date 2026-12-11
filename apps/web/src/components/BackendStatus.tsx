import { getApiHealth } from "@/lib/api";

export default async function BackendStatus() {
  try {
    const health = await getApiHealth();

    return (
      <div>
        <span>● Backend Connected</span>
        <p>Service: {health.service}</p>
        <p>Status: {health.status}</p>
      </div>
    );
  } catch {
    return (
      <div>
        <span>● Backend Unavailable</span>
        <p>Unable to connect to Django API.</p>
      </div>
    );
  }
}