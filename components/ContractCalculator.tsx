'use client';

import { useState } from 'react';

const fields = [
  ['Qualified opportunities per month', '2', 0, 100000],
  ['Your historical close rate (%)', '25', 0, 100],
  ['Average annual revenue per new account ($)', '25000', 1, 1e9],
  ['Gross margin after direct costs (%)', '35', 0, 100],
  ['Monthly PlumFlow fee ($)', '2000', 1, 1e9],
] as const;
const initial = fields.map(([, value]) => String(value));
const money = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 0,
});
const count = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });

export default function ContractCalculator() {
  const [inputs, setInputs] = useState(initial);
  const [monthly, rate, value, margin, fee] = inputs.map(Number);
  const invalid = inputs.map((v, i) =>
    v.trim() === '' || !Number.isFinite(Number(v)) ||
    Number(v) < fields[i][2] || Number(v) > fields[i][3]
  );
  const opportunities = monthly * 12;
  const wins = opportunities * rate / 100;
  const revenue = wins * value;
  const gross = revenue * margin / 100;
  const fees = fee * 12;
  const remaining = gross - fees;

  return <section className="sec dark dark-grid" id="calculator">
    <div className="wrap">
      <span className="eyebrow">Commercial revenue calculator</span>
      <h2 className="h2">How Much New Revenue Could PlumFlow Generate for Your Business?</h2>
      <p className="lead">Use your close rate and average account value to explore a year of new opportunities. The starting figures are an example, not a quote or a guarantee.</p>
      <div className="pf-grid">
        <div>
          {fields.map(([label, , min, max], i) => <label key={label}>{label}
            <input type="number" min={min} max={max} step="any" inputMode="decimal"
              required aria-invalid={invalid[i]} value={inputs[i]} onChange={e => {
                const next = e.target.value;
                setInputs(current => current.map((v,j) => j === i ? next : v));
              }} />
            {invalid[i] && <small>Enter a value from {min} to {count.format(max)}.</small>}
          </label>)}
          <button type="button" onClick={() => setInputs(initial)}>Reset example</button>
        </div>
        <aside aria-live="polite" aria-atomic="true">
          {invalid.some(Boolean) ? 'Check the highlighted inputs to see your estimate.' : <>
            Potential annualized revenue
            <strong>{money.format(revenue)}</strong>
            <p>{count.format(opportunities)} opportunities in 12 months × {rate}% close rate = {count.format(wins)} expected wins</p>
            <p>Annualized gross profit · {money.format(gross)}</p>
            <p>12 months of PlumFlow fees · {money.format(fees)}</p>
            {remaining < 0 ? 'Shortfall after direct costs and fees' : 'Remaining after direct costs and fees'}
            <strong>{money.format(remaining)}</strong>
            <p>Annualized return on fees · {(remaining / fees * 100).toFixed(2)}%</p>
            Full-year accounts needed to cover fees · {margin > 0 ? Math.ceil(fees * 100 / (value * margin)) : 'No break-even at zero margin'}
          </>}
        </aside>
      </div>
      <p>Each win counts as a full year of service. A contract starting halfway through the year may earn only half its annual value that year. Fractional wins represent averages. Figures exclude overhead and taxes.</p>
    </div>
  </section>;
}
