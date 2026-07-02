"use client";
import { useState } from "react";

function diffYMD(from, to) {
  let y = to.getFullYear() - from.getFullYear();
  let m = to.getMonth() - from.getMonth();
  let d = to.getDate() - from.getDate();
  if (d < 0) {
    m -= 1;
    d += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { y, m, d };
}

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [asOf, setAsOf] = useState(() => new Date().toISOString().slice(0, 10));

  const from = dob ? new Date(dob) : null;
  const to = asOf ? new Date(asOf) : new Date();
  const valid = from && !isNaN(from) && from <= to;
  const age = valid ? diffYMD(from, to) : null;
  const totalDays = valid ? Math.floor((to - from) / 86400000) : 0;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">Date of birth</span>
          <input
            type="date"
            className="field mt-1.5 result-num"
            value={dob}
            max={asOf}
            onChange={(e) => setDob(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">Age as on</span>
          <input
            type="date"
            className="field mt-1.5 result-num"
            value={asOf}
            onChange={(e) => setAsOf(e.target.value)}
          />
        </label>
      </div>

      {age ? (
        <div className="mt-7 border-[3px] border-ink bg-ink text-paper p-6 sm:p-7">
          <p className="text-[0.65rem] uppercase tracking-[0.2em] font-bold text-amber">Exact age</p>
          <p className="h-display text-3xl sm:text-4xl mt-2">
            <span className="result-num">{age.y}</span> years,{" "}
            <span className="result-num">{age.m}</span> months,{" "}
            <span className="result-num">{age.d}</span> days
          </p>
          <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="result-num text-lg">{(age.y * 12 + age.m).toLocaleString("en-IN")}</p>
              <p className="text-[0.6rem] uppercase tracking-widest text-paper/50 mt-1">Months</p>
            </div>
            <div>
              <p className="result-num text-lg">{Math.floor(totalDays / 7).toLocaleString("en-IN")}</p>
              <p className="text-[0.6rem] uppercase tracking-widest text-paper/50 mt-1">Weeks</p>
            </div>
            <div>
              <p className="result-num text-lg">{totalDays.toLocaleString("en-IN")}</p>
              <p className="text-[0.6rem] uppercase tracking-widest text-paper/50 mt-1">Days</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-7 text-sm text-muted">
          Pick a date of birth to see the exact age.
        </p>
      )}
    </div>
  );
}
