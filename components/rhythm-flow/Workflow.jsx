"use client";

import { useEffect, useId, useRef, useState } from "react";
import { adjustments, copy, stages } from "./copy";
import { FlowGraphic } from "./flow-graphic";

export default function Workflow({ lang }) {
  const c = copy[lang];
  const id = useId();
  const [index, setIndex] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [approved, setApproved] = useState(true);
  const tabRefs = useRef([]);
  const root = useRef(null);
  const stageList = stages[lang];
  const [, title, detail, input, output, result] = stageList[index];
  const [body, incoming, outgoing, outcome] = !approved && index >= 3
    ? adjustments[lang][index - 3]
    : [detail, input, output, result];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === 4) setPlaying(false);
      else {
        setIndex(index + 1);
        setFocusIndex(index + 1);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [index, playing]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(root.current);
    const handleVisibility = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  function select(next) {
    setPlaying(false);
    setFocusIndex(next);
    setIndex(next);
  }

  function onKey(event, active) {
    const next = {
      ArrowRight: (active + 1) % 5,
      ArrowLeft: (active + 4) % 5,
      Home: 0,
      End: 4,
    }[event.key];
    if (next == null) return;
    event.preventDefault();
    setFocusIndex(next);
    tabRefs.current[next]?.focus();
  }

  function toggle() {
    if (!playing && index === 4) {
      setIndex(0);
      setFocusIndex(0);
      setApproved(true);
    }
    setPlaying(!playing);
  }

  return <div className="flow-interactive" ref={root}>
    <div className="flow-controller">
      <div className="rf-tabbar" role="tablist" aria-label={c.technology}>
        {stageList.map(([tab], i) => <button type="button" key={tab}
          className="sb-tabs-trigger" ref={node => { tabRefs.current[i] = node; }}
          id={`${id}-tab-${i}`} role="tab" aria-selected={index === i}
          aria-controls={`${id}-panel-${i}`} tabIndex={i === focusIndex ? 0 : -1}
          onClick={() => select(i)} onKeyDown={event => onKey(event, i)}>
          <span aria-hidden="true">0{i + 1}</span>{tab}
        </button>)}
      </div>
      <button className="sb-button sb-button--line play-button" type="button" onClick={toggle}>{playing ? c.pause : c.play}</button>
    </div>
    {stageList.map(([tab], i) => <div hidden={i !== index} role="tabpanel" key={tab}
      id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`}>
      {i === index && <>
        <FlowGraphic step={{ id: String(i), input: incoming, output: outgoing, result: outcome }} index={i}
          approved={approved} lang={lang} order={c.order} concept={c.concept} outcome={c.result} animate />
        {i === 3 && <div className="flow-decisions" role="group" aria-label={c.choose}>
          <span>{c.choose}</span>
          <button type="button" aria-pressed={approved} onClick={() => { setPlaying(false); setApproved(true); }}>{c.approve}</button>
          <button type="button" aria-pressed={!approved} onClick={() => { setPlaying(false); setApproved(false); }}>{c.adjust}</button>
        </div>}
        <div className="step-copy">
          <div><h3>{title}</h3><p>{body}</p></div>
          <dl><div><dt>{c.incoming}</dt><dd>{incoming}</dd></div><div><dt>{c.outgoing}</dt><dd>{outgoing}</dd></div></dl>
        </div>
      </>}
    </div>)}
    <p className="sr-only" aria-live="polite">{title}. {outcome}.</p>
    <noscript><ol className="flow-note">{stageList.map(([tab, name, info]) => <li key={tab}><strong>{name}</strong> {info}</li>)}</ol></noscript>
  </div>;
}
