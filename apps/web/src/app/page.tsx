import { Suspense } from "react";
import BackendStatus from "@/components/BackendStatus";

export default function Home() {
  return (
    <main>
      <h1>Scalable Systems Playground</h1>
      <p>Explore, build and understand scalable systems.</p>

      <Suspense fallback={<p>Checking backend connection...</p>}>
        <BackendStatus />
      </Suspense>
    </main>
  );
}
