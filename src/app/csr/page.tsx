import { DemoPanel } from "@/components/DemoPanel";
import { CsrDemo } from "@/components/CsrDemo";
import { logServer } from "@/lib/log";

export default function CsrPage() {
  logServer("page.tsx /csr", "shell only — data fetched client-side");
  return (
    <DemoPanel
      title="Client-Side Rendering"
      badge="CSR"
      badgeColor="orange"
      description="This page shell is still a Server Component, but the data below is fetched in the browser after hydration. You'll see a loading state, then client-fetched values. Refresh — the shell is cached/static, but client fetch always runs."
      codeHint={`// components/CsrDemo.tsx
'use client';

export function CsrDemo() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/time').then(res => res.json()).then(setData);
  }, []);

  return <div>{data?.renderedAt}</div>;
}`}
    >
      <CsrDemo />
    </DemoPanel>
  );
}
