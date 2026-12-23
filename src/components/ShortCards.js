import {translate} from '@docusaurus/Translate';
import React from 'react';
import Link from '@docusaurus/Link';

/** Links to the short, child-friendly versions. Used on the homepage and on /about/short/. */
export default function ShortCards({headingLevel: Heading = 'h3'}) {
  const cards = [
    ['ethos', 'voice', translate({id: 'site.short.ethos.title', message: 'What is an ethos?'}), translate({id: 'site.short.ethos.copy', message: 'Your own idea of what is right, and how to talk about it with others.'})],
    ['virtues', 'grow', translate({id: 'site.short.virtues.title', message: 'What are virtues?'}), translate({id: 'site.short.virtues.copy', message: 'Good qualities like courage and hope, and why too much can go wrong.'})],
    ['rights', 'world', translate({id: 'site.short.rights.title', message: 'What rights should I have?'}), translate({id: 'site.short.rights.copy', message: 'Our proposals for children, each with a small example.'})],
    ['duties', 'strip', translate({id: 'site.short.duties.title', message: 'What do I owe others?'}), translate({id: 'site.short.duties.copy', message: 'Why we also think of frogs, neighbours, and children not yet born.'})],
  ];
  return <div className="short-grid">{cards.map(([slug, color, title, copy]) => <Link key={slug} className={`short-card ${color}`} to={`/about/short/${slug}/`}>
    <Heading>{title}</Heading><p>{copy}</p><span className="short-card-more">{translate({id: 'site.short.read', message: 'Read the short version'})} <span aria-hidden="true">→</span></span>
  </Link>)}</div>;
}
