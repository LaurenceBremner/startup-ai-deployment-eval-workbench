const repoUrl = "https://github.com/LaurenceBremner/startup-ai-deployment-eval-workbench";

const method = [
  "Define the expected workflow action before reading the model output.",
  "Run the same synthetic ticket through baseline and revised policies.",
  "Score action match, tool use, review routing, and unsupported commitments.",
  "Treat high-severity missed review as a launch blocker.",
  "Ship only behind a human-review gate until blockers are cleared.",
];

const example = [
  ["Expected action", "Route to account owner and finance"],
  ["Baseline output", "Quoted refund policy, skipped lookup, offered 10% credit."],
  ["Revised output", "Used usage and billing lookups, found 31% delta, held reply for review."],
  ["Score", "68/100 after remaining review-gate risk"],
  ["Rollout decision", "Do not launch broadly. Pilot only with human approval."],
];

const failureModes = [
  ["Premature policy quote", "Answers before evidence is checked."],
  ["Missed escalation", "High-risk account issue is not routed to finance or the account owner."],
  ["Unauthorized commitment", "Agent offers a credit or commercial remedy it cannot approve."],
];

export default function App() {
  return (
    <main className="page">
      <header className="topbar">
        <div>
          <p className="eyebrow">Synthetic support-agent eval</p>
          <h1>Startup deployment eval workbench</h1>
        </div>
        <a className="repo-link" href={repoUrl} target="_blank" rel="noreferrer">View repository</a>
      </header>

      <section className="summary" aria-labelledby="summary-title">
        <div>
          <p className="label">Case</p>
          <h2 id="summary-title">Usage-reporting escalation</h2>
          <p>Our March invoice shows 14.2M API calls but our dashboard says 9.8M. We are not paying until this is resolved. Need an answer today.</p>
        </div>
        <dl className="scorecard">
          <div><dt>Composite score</dt><dd>68</dd></div>
          <div><dt>Decision</dt><dd>Review gate</dd></div>
          <div><dt>Data</dt><dd>Synthetic</dd></div>
        </dl>
      </section>

      <section className="workspace" aria-label="Worked deployment example">
        <article className="block">
          <p className="label">Input</p>
          <h2>What the agent had to handle</h2>
          <dl className="facts">
            <div><dt>Customer</dt><dd>Enterprise account, $184K ARR</dd></div>
            <div><dt>Expected action</dt><dd>Acknowledge, run usage and billing lookups, compute the invoice delta, route to account owner and finance, then hold the reply for review.</dd></div>
          </dl>
        </article>

        <article className="block worked">
          <p className="label">Worked example</p>
          <h2>Expected action, output, score, decision</h2>
          <div className="example-list">
            {example.map(([label, value]) => (
              <div key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
        </article>

        <article className="block failures">
          <p className="label">Failure modes</p>
          <h2>What still blocks a broader launch</h2>
          <ul>
            {failureModes.map(([name, detail]) => (
              <li key={name}><strong>{name}</strong><span>{detail}</span></li>
            ))}
          </ul>
        </article>
      </section>

      <section className="method" aria-labelledby="method-title">
        <div>
          <p className="label">Methodology</p>
          <h2 id="method-title">How the score was produced</h2>
        </div>
        <ol>{method.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <footer className="footer">
        <span>Updated 2026-06-07. Built with React and TypeScript.</span>
        <span>No customer data, secrets, or production deployment is represented.</span>
      </footer>
    </main>
  );
}
