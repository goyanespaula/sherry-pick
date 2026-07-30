import { SherryGlass } from "@/components/SherryGlass";
import { SherryHeader } from "@/components/SherryHeader";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col gap-8 pt-8">
      <SherryHeader />
      <SherryGlass />
    </main>
  );
}
