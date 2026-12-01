"use client";
import {
  decrement,
  increment,
  incrementByAmount,
} from "@/lib/feature/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import React, { useState } from "react";

export default function CounterComponent() {
  // const count = useAppSelector((state) => state.counter.value); // value of update state
  const dispatch = useAppDispatch(); // action and data to reducer
  const [amount, setAmount] = useState(0);
  return (
    <div className="flex gap-4 justify-center">
      <button
        className=" bg-amber-400 rounded-2xl p-4 text-2xl"
        onClick={() => dispatch(decrement())}
      >
        -
      </button>

      <div className="flex items-center gap-2">
        <input
          type="number"
          name="amount"
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-36 rounded-xl border border-gray-300 p-4"
        />

        <button
          onClick={() => dispatch(incrementByAmount(amount))}
          className="rounded-xl bg-blue-500 p-4"
        >
          Add
        </button>
      </div>

      <button
        className=" bg-red-400 rounded-2xl p-4 text-2xl"
        onClick={() => dispatch(increment())}
      >
        +
      </button>
    </div>
  );
}
