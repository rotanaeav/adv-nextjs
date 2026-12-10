import type { Metadata } from "next";
import CounterComponent from "@/components/counter/CounterComponent";
import CounterUI from "@/components/counter/CounterUI";

export const metadata: Metadata = {
  title: "Counter",
  description: "Interactive Redux Toolkit counter demo at RTN Store.",
  alternates: {
    canonical: "/counter",
  },
};

export default function page() {
  return (
    <div className="mx-auto text-base">
      <CounterUI />
      <CounterComponent />
    </div>
  );
}
