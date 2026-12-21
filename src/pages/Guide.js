// import React, { useState } from 'react';
// import { inr } from '../api';
// const steps = [
//   ['Set your budget', 'Include stamp duty, registration charges, legal fees and fencing or interiors, not only the price.'],
//   ['Visit the site', 'Check road access, water, electricity, drainage and whether the land floods in the monsoon.'],
//   ['Verify documents', 'Have a property lawyer check the title before you pay any advance.'],
//   ['Sign the sale agreement', 'Put price, advance, timeline and refund terms in writing.'],
//   ['Register and transfer', 'Register the sale deed at the Sub-Registrar office, then apply for patta transfer.'],
// ];
// const faqs = [
//   ['What is a patta?', 'A revenue record showing who holds the land, with survey number and extent. Check it against the sale deed.'],
//   ['What is an Encumbrance Certificate (EC)?', 'It lists registered transactions on a property, such as sales and mortgages, for a chosen period.'],
//   ['What do DTCP and CMDA approval mean?', 'They are planning approvals for layouts: CMDA for the Chennai Metropolitan Area and DTCP for most other parts of Tamil Nadu.'],
//   ['When should I check TNRERA?', 'For new layouts and apartment projects, search the project on the TNRERA website to see its registration and details.'],
//   ['Can I get a home loan for a plot?', 'Many lenders offer plot loans for approved layouts. Terms differ, so compare offers before you book.'],
// ];
// const css = `
// .g-title { color: var(--navy); font-size: 24px; margin-bottom: 18px; }
// .g-steps { list-style: none; counter-reset: step; display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-bottom: 48px; }
// .g-steps li { counter-increment: step; background: var(--white); border: 1px solid #e2e7f0; border-radius: var(--radius); box-shadow: var(--shadow); padding: 22px 18px; }
// .g-steps li::before { content: counter(step); display: grid; place-items: center; width: 38px; height: 38px; margin-bottom: 14px; border-radius: 50%; background: var(--navy); color: var(--gold-light); font-weight: 700; }
// .g-steps h3 { color: var(--navy); font-size: 16px; margin-bottom: 6px; }
// .g-steps p { font-size: 14px; color: var(--muted); }
// .g-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
// .g-cols summary { cursor: pointer; font-weight: 600; }
// @media (max-width: 1000px) { .g-steps { grid-template-columns: repeat(2, 1fr); } .g-cols { grid-template-columns: 1fr; } }
// @media (max-width: 600px) { .g-steps { grid-template-columns: 1fr; } }
// `;
// export default function Guide() {
//   const [c, setC] = useState({ amount: 2000000, rate: 9, years: 15 });
//   const r = c.rate / 1200;
//   const n = c.years * 12;
//   const emi = n > 0 ? (r ? (c.amount * r) / (1 - (1 + r) ** -n) : c.amount / n) : 0;
//   return (
//     <>
//       <section className="page-hero"><div className="container">
//         <h1>Property buying guide</h1>
//         <p>What to check before you buy in Tamil Nadu</p>
//       </div></section>
//       <style>{css}</style>
//       <section className="section">
//         <div className="container">
//           <h2 className="g-title">Five steps to a safe purchase</h2>
//           <ol className="g-steps">
//             {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
//           </ol>
//           <div className="g-cols">
//             <div>
//               <h2 className="g-title">EMI calculator</h2>
//               <div className="emi">
//                 {[['amount', 'Loan amount (₹)'], ['rate', 'Interest (% a year)'], ['years', 'Years']].map(([k, label]) => (
//                   <label key={k}>{label}
//                     <input type="number" min="0" value={c[k] || ''} onChange={(e) => setC({ ...c, [k]: Math.max(0, Number(e.target.value)) })} />
//                   </label>
//                 ))}
//                 <output>Monthly EMI: <b>{inr(emi)}</b></output>
//               </div>
//               <p className="muted">An estimate only. Your lender decides the actual rate and charges.</p>
//             </div>
//             <div>
//               <h2 className="g-title">Common questions</h2>
//               {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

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
const css = `
.g-title { color: var(--navy); font-size: 24px; margin-bottom: 18px; }
.g-steps { list-style: none; counter-reset: step; display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; margin-bottom: 48px; }
.g-steps li { counter-increment: step; background: var(--white); border: 1px solid #e2e7f0; border-radius: var(--radius); box-shadow: var(--shadow); padding: 22px 18px; }
.g-steps li::before { content: counter(step); display: grid; place-items: center; width: 38px; height: 38px; margin-bottom: 14px; border-radius: 50%; background: var(--navy); color: var(--gold-light); font-weight: 700; }
.g-steps h3 { color: var(--navy); font-size: 16px; margin-bottom: 6px; }
.g-steps p { font-size: 14px; color: var(--muted); }
.g-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
.g-cols summary { cursor: pointer; font-weight: 600; }
@media (max-width: 1000px) { .g-steps { grid-template-columns: repeat(2, 1fr); } .g-cols { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .g-steps { grid-template-columns: 1fr; } }
`;
export default function Guide() {
  const [c, setC] = useState({ amount: 2000000, rate: 9, years: 15 });
  const r = c.rate / 1200;
  const n = c.years * 12;
  const emi = n > 0 ? (r ? (c.amount * r) / (1 - (1 + r) ** -n) : c.amount / n) : 0;
  return (
    <>
      <style>{`.page-hero.g-banner { background: linear-gradient(rgba(7,28,64,.78), rgba(11,42,91,.7)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80') center/cover; }`}</style>
      <section className="page-hero g-banner"><div className="container">
        <h1>Property buying guide</h1>
        <p>What to check before you buy in Tamil Nadu</p>
      </div></section>
      <style>{css}</style>
      <section className="section">
        <div className="container">
          <h2 className="g-title">Five steps to a safe purchase</h2>
          <ol className="g-steps">
            {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
          <div className="g-cols">
            <div>
              <h2 className="g-title">EMI calculator</h2>
              <div className="emi">
                {[['amount', 'Loan amount (₹)'], ['rate', 'Interest (% a year)'], ['years', 'Years']].map(([k, label]) => (
                  <label key={k}>{label}
                    <input type="number" min="0" value={c[k] || ''} onChange={(e) => setC({ ...c, [k]: Math.max(0, Number(e.target.value)) })} />
                  </label>
                ))}
                <output>Monthly EMI: <b>{inr(emi)}</b></output>
              </div>
              <p className="muted">An estimate only. Your lender decides the actual rate and charges.</p>
            </div>
            <div>
              <h2 className="g-title">Common questions</h2>
              {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}