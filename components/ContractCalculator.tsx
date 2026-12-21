'use client';

import { useState } from 'react';

const fields = [
  ['Annual revenue per new contract ($)', '50000', 1],
  ['Gross margin after direct costs (%)', '30', 0],
  ['New contracts won', '1', 0],
  ['Monthly PlumFlow fee ($)', '1500', 1],
] as const;
const initial = fields.map(([, value]) => String(value));
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function ContractCalculator() {
  const [inputs, setInputs] = useState(initial);
  const [sales, margin, wins, monthly] = inputs.map(Number);
  const valid = inputs.every((v, i) => v !== '' && Number(v) >= fields[i][2] && Number(v) <= 1e9)
    && margin <= 100 && Number.isInteger(wins);
  const profit = Math.round(sales * margin);
  const fees = Math.round(monthly * 100) * 12;
  const net = profit * wins - fees;

  return <section className="sec dark dark-grid" id="calculator">
    <div className="wrap">
      <span className="eyebrow">Contract calculator</span>
      <h2 className="h2">How much work covers your fee?</h2>
      <p className="lead">Try your own numbers. The example assumes a full year of work per contract and 12 monthly payments.</p>
      <div className="pf-grid">
        <div>
          {fields.map(([label, , min], i) => <label key={label}>{label}
            <input type="number" min={min} max={i === 1 ? 100 : 1e9} step={i === 2 ? 1 : 'any'}
              required value={inputs[i]} onChange={e => setInputs(inputs.map((v,j) => j === i ? e.target.value : v))} />
          </label>)}
          <button type="button" onClick={() => setInputs(initial)}>Reset example</button>
        </div>
        <aside aria-live="polite" aria-atomic="true">
          {valid ? <>
            Annual gross profit after service fees
            <strong>{money.format(net / 100)}</strong>
            <p>Gross profit from new work · {money.format(profit * wins / 100)}</p>
            <p>Annual fees · {money.format(fees / 100)}</p>
            <p>Return on fees · {(net / fees * 100).toFixed(1)}%</p>
            Contracts needed to break even
            <strong>{profit ? Math.ceil(fees / profit) : 'No break-even'}</strong>
          </> : 'Check all four fields. Use a margin of 0–100%, whole contracts and dollar amounts of at least $1.'}
        </aside>
      </div>
      <p>Excludes overhead and taxes. Actual results depend on timing, costs and sales. Opportunities are not guaranteed wins.</p>
    </div>
  </section>;
}
