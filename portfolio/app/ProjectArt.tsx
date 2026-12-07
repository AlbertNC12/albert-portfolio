export default function ProjectArt({ index }: { index: number }) {
  return <div className={"art art-" + index} aria-hidden="true">
    <svg viewBox="0 0 200 110" width="100%" height="100%" fill="none">
      {index === 0 && <>
        <path d="M58 36V18h17m50 0h17v18m0 38v18h-17m-50 0H58V74" stroke="#844f42" strokeWidth="2"/>
        <path d="M79 69 69 53q-3-6 2-8 3-2 7 3l9 11-4-29q-1-7 4-7 4-1 5 5l4 21-1-28q0-7 5-7t5 7l1 27 3-24q1-6 5-5 5 0 4 7l-2 26 5-17q2-5 6-3t2 7l-6 28q-3 20-20 22-15 2-24-19Z" fill="#f6d1bc" stroke="#62483d" strokeWidth="2.3"/>
        <g className="hand-sweep"><path d="M55 56h90" stroke="#f9f5da" strokeWidth="7" opacity=".55"/><path d="M52 56h96" stroke="#245a51" strokeWidth="2"/></g>
      </>}
      {index === 1 && <>
        <defs><pattern id="finish-check" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#25453e"/><path d="M0 0h5v5H0zm5 5h5v5H5z" fill="#ece2cb"/></pattern></defs>
        <path d="M0 35h200M0 83h200" stroke="#a9b5a4"/><rect x="165" y="36" width="10" height="46" fill="url(#finish-check)"/>
        <g className="race-car" transform="translate(52 45)">
          <path d="M-27 12h19m-12 7h11" stroke="#d5c4ab" strokeWidth="2"/>
          <g fill="#101e1d"><rect x="8" width="14" height="9" rx="3"/><rect x="8" y="20" width="14" height="9" rx="3"/><rect x="53" y="1" width="10" height="8" rx="2"/><rect x="53" y="20" width="10" height="8" rx="2"/></g>
          <path d="M3 3h5v23H3zm5 10 20-7h13l8 5 17 2v3l-17 2-8 5H28L8 17zm57-9h4v21h-4z" fill="#e9a18d"/><ellipse cx="37" cy="14.5" rx="7" ry="4" fill="#233f3b"/>
        </g>
      </>}
      {index === 2 && <>
        <rect className="link-pill" x="13" y="36" width="174" height="38" rx="19" fill="#f8eee0" stroke="#826d56"/>
        <g fill="#153d37" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontStyle="normal">
          <text className="link-long" x="100" y="59" fontSize="10">example.com/articles/42</text>
          <text className="link-short" x="100" y="60" fontSize="14">go/a7</text>
        </g>
      </>}
    </svg>
  </div>;
}
