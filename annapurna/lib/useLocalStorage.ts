"use client";

import { useEffect, useState } from "react";
import { readStorage, writeStorage } from "./storage";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readStorage<T>(key, initialValue));
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    writeStorage<T>(key, value);
  }, [key, value, ready]);

  return [value, setValue, ready] as const;
}
