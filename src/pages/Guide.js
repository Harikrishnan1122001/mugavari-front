import React, { useState } from 'react';
import { inr } from '../api';

const steps = [
  ['Set your budget', 'Include stamp duty, registration charges, legal fees and fencing or interiors, not only the price.'],
  ['Visit the site', 'Check road access, water, electricity, drainage and whether the land floods in the monsoon.'],
  ['Verify documents', 'Have a property lawyer check the title before you pay any advance.'],
  ['Sign the sale agreement', 'Put price, advance, timeline and refund terms in writing.'],
  ['Register and transfer', 'Register the sale deed at the Sub-Registrar office, then apply for patta transfer.'],
];
const faqs = [
  ['What is a patta?', 'A revenue record showing who holds the land, with survey number and extent. Check it against the sale deed.'],
  ['What is an Encumbrance Certificate (EC)?', 'It lists registered transactions on a property, such as sales and mortgages, for a chosen period.'],
  ['What do DTCP and CMDA approval mean?', 'They are planning approvals for layouts: CMDA for the Chennai Metropolitan Area and DTCP for most other parts of Tamil Nadu.'],
  ['When should I check TNRERA?', 'For new layouts and apartment projects, search the project on the TNRERA website to see its registration and details.'],
  ['Can I get a home loan for a plot?', 'Many lenders offer plot loans for approved layouts. Terms differ, so compare offers before you book.'],
];

export default function Guide() {
  const [c, setC] = useState({ amount: 2000000, rate: 9, years: 15 });
  const r = c.rate / 1200;
  const n = c.years * 12;
  const emi = n > 0 ? (r ? (c.amount * r) / (1 - (1 + r) ** -n) : c.amount / n) : 0;
  return (
    <>
      <section className="page-hero"><div className="container">
        <h1>Property buying guide</h1>
        <p>What to check before you buy in Tamil Nadu</p>
      </div></section>
      <section className="section"><div className="container narrow">
        <h2>Five steps to a safe purchase</h2>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ol>
        <h2>EMI calculator</h2>
        <div className="emi">
          {[['amount', 'Loan amount (₹)'], ['rate', 'Interest (% a year)'], ['years', 'Years']].map(([k, label]) => (
            <label key={k}>{label}
              <input type="number" min="0" value={c[k] || ''} onChange={(e) => setC({ ...c, [k]: Math.max(0, Number(e.target.value)) })} />
            </label>
          ))}
          <output>Monthly EMI: <b>{inr(emi)}</b></output>
        </div>
        <p className="muted">An estimate only. Your lender decides the actual rate and charges.</p>
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>
    </>
  );
}
