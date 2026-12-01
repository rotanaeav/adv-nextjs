import CounterComponent from "@/components/counter/CounterComponent";
import CounterUI from "@/components/counter/CounterUI";
import React, { Suspense } from "react";

export default function page() {
  return (
    <div className="mx-auto">
      <CounterUI />
      <CounterComponent />
    </div>
  );
}
