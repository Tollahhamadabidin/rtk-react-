'use client';

import { useAppDispatch } from "@/store/hook";
import { increament, decreament, resetValue } from "@/features/countSlice/countSlice";

export default function ButtonComponent() {
  const dispatch = useAppDispatch();

  return (
    <div>
      <button onClick={() => dispatch(increament(1))}>
  Increment
</button>

      <button onClick={() => dispatch(decreament(1))}>
        Decrement
      </button>

      <button onClick={() => dispatch(resetValue())}>
        Reset
      </button>
    </div>
  );
}