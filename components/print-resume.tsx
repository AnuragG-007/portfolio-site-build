"use client";
import { Printer } from "lucide-react";

export default function PrintResume() {
  return <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-200"><Printer size={18} /> Print / save as PDF</button>;
}
