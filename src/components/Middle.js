import {translate} from '@docusaurus/Translate';
import React from 'react';

/** Shows a virtue as the middle between too little and too much. */
export default function Middle({little, right, much}) {
  const parts = [
    ['little', translate({id: 'site.middle.little', message: 'Too little'}), little],
    ['right', translate({id: 'site.middle.right', message: 'Just right'}), right],
    ['much', translate({id: 'site.middle.much', message: 'Too much'}), much],
  ];
  return <dl className="middle">{parts.map(([kind, label, text]) => <div key={kind} className={`middle-${kind}`}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}
