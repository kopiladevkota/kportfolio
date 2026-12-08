import { useEffect, useState } from 'react';

/**
 * Types each role, pauses, deletes it and moves on. The pre-rendered HTML and
 * screen readers get the full list; reduced motion shows the roles in turn
 * without the typing.
 */
export function Typewriter({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [phase, setPhase] = useState<'hold' | 'erase' | 'type'>('hold');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const t = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
      return () => window.clearInterval(t);
    }
    const word = words[index];
    let t: number;
    if (phase === 'hold') t = window.setTimeout(() => setPhase('erase'), 1800);
    else if (phase === 'erase') {
      t = window.setTimeout(() => {
        if (text.length > 0) setText(text.slice(0, -1));
        else {
          setIndex((i) => (i + 1) % words.length);
          setPhase('type');
        }
      }, 38);
    } else {
      t = window.setTimeout(() => {
        if (text.length < word.length) setText(word.slice(0, text.length + 1));
        else setPhase('hold');
      }, 70);
    }
    return () => window.clearTimeout(t);
  }, [phase, text, index, words]);

  useEffect(() => {
    // Keep the shown text in step when reduced motion cycles the index.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setText(words[index]);
  }, [index, words]);

  return (
    <p className="typer">
      <span className="visually-hidden">{words.join(', ')}</span>
      <span aria-hidden="true">
        <span className="typer__prompt">&gt;</span> {text}
        <span className="typer__caret" />
      </span>
    </p>
  );
}
