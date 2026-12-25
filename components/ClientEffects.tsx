"use client";
import { useEffect } from "react";
import { initEffects } from "@/lib/effects";

export default function ClientEffects() {
  useEffect(() => { initEffects(); }, []);
  return null;
}
