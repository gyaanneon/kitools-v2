"use client";
import { useState } from "react";

const fmt = (n) =>
  "₹" + Math.round(n).toLocaleString("en-IN");

export default function EmiCalculator() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const P = Number(amount) || 0;
  const r = (Number(rate) || 0) / 12 / 100;
  const n = (Number(years) || 0) * 12;

  const emi =
    r > 0 && n > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : n > 0 ? P / n : 0;
  const total = emi * n;
  const interest = total - P;
  const interestShare = total > 0 ? (interest / total) * 100 : 0;

  return (
    <div>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">Loan amount (₹)</span>
          <input
            type="number"
            className="field mt-1.5 result-num"
            value={amount}
            min="0"
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">Interest rate (% p.a.)</span>
          <input
            type="number"
            step="0.05"
            className="field mt-1.5 result-num"
            value={rate}
            min="0"
            onChange={(e) => setRate(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">Tenure (years)</span>
          <input
            type="number"
            className="field mt-1.5 result-num"
            value={years}
            min="0"
            onChange={(e) => setYears(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-7 border-[3px] border-ink bg-ink text-paper p-6 sm:p-7">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] font-bold text-amber">Monthly EMI</p>
        <p className="result-num text-4xl sm:text-5xl mt-2">{fmt(emi)}</p>
        <div className="mt-6 h-2 rounded-full bg-white/15 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-amber transition-all duration-500"
            style={{ width: `${interestShare}%` }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-paper/50 text-[0.65rem] uppercase tracking-widest">Principal</p>
            <p className="result-num mt-1">{fmt(P)}</p>
          </div>
          <div className="text-right">
            <p className="text-paper/50 text-[0.65rem] uppercase tracking-widest">
              Total interest <span className="text-amber">({interestShare.toFixed(0)}%)</span>
            </p>
            <p className="result-num mt-1">{fmt(interest)}</p>
          </div>
        </div>
        <p className="mt-4 pt-4 border-t border-white/10 text-sm text-paper/60">
          Total payment over {n} months: <span className="result-num text-paper">{fmt(total)}</span>
        </p>
      </div>
    </div>
  );
}
