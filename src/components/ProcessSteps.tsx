const steps = [
  {
    title: 'Call us or fill the form',
    text: 'Tell us what’s happening with your system. The fastest route is always a quick phone call to our emergency line.',
  },
  {
    title: 'Rapid triage over the phone',
    text: 'We ask the right questions to understand the fault, confirm we can help and agree the fixed call-out price up front.',
  },
  {
    title: 'Engineer dispatched',
    text: 'An F-Gas certified engineer heads to you — same day wherever possible — with the common parts that most faults need.',
  },
  {
    title: 'Fault fixed, system back online',
    text: 'We diagnose, repair and test on site, then leave your air conditioning running properly again.',
  },
];

export default function ProcessSteps() {
  return (
    <ol className="steps steps--4" style={{ listStyle: 'none', padding: 0 }}>
      {steps.map((s, i) => (
        <li key={s.title} className="step">
          <span className="step__num" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
