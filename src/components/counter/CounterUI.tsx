"use client";
import { useAppSelector } from "@/lib/hooks";
import React from "react";

export default function CounterUI() {
  const count = useAppSelector((state) => state.counter.value);
  return <div className="p-4 text-4xl text-center">Counter: {count}</div>;
}
