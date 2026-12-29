// Python runs in a worker, off the page's own thread, so a loop that never ends can be stopped.
import { useCallback, useEffect, useRef, useState } from 'react';

const LIMIT = 10_000; // stop a run after 10 seconds

export default function usePython(exercise) {
  const worker = useRef(null);
  const calls = useRef(new Map());
  const nextId = useRef(0);
  const ready = useRef(null);
  const [state, setState] = useState({ phase: 'loading', error: '' });

  const ask = useCallback((message, limit) => new Promise((done, fail) => {
    const id = ++nextId.current;
    const timer = limit && setTimeout(() => { calls.current.delete(id); fail(new Error('too long')); }, limit);
    calls.current.set(id, m => { clearTimeout(timer); m.failed ? fail(new Error(m.failed)) : done(m.result); });
    worker.current.postMessage({ id, ...message });
  }), []);

  const start = useCallback(() => {
    worker.current?.terminate();
    calls.current = new Map();
    const w = new Worker(`${import.meta.env.BASE_URL}playground/worker.js`, { type: 'module' });
    w.onmessage = ({ data }) => { calls.current.get(data.id)?.(data); calls.current.delete(data.id); };
    w.onerror = () => { for (const c of calls.current.values()) c({ failed: 'the Python worker did not start' }); calls.current.clear(); };
    worker.current = w;
    setState({ phase: 'loading', error: '' });
    ready.current = ask({ do: 'start', exercise: exercise.id, files: exercise.files });
    ready.current.then(
      () => worker.current === w && setState({ phase: 'ready', error: '' }),
      e => worker.current === w && setState({ phase: 'failed', error: e.message }),
    );
  }, [ask, exercise]);

  useEffect(() => {
    start();
    return () => { worker.current?.terminate(); worker.current = null; };
  }, [start]);

  const look = useCallback(async step => {
    await ready.current;
    return ask({ do: 'look', exercise: exercise.id, step });
  }, [ask, exercise]);

  const run = useCallback(async (step, code) => {
    try {
      return await ask({ do: 'run', exercise: exercise.id, step: step.id, code, errors: step.errors }, LIMIT);
    } catch (e) {
      start(); // a fresh Python, ready for the next run
      return {
        status: 'error', output: '', cluster: null,
        message: e.message === 'too long'
          ? 'Your code was still running after 10 seconds, so it was stopped. Look for a loop that never ends.'
          : `Python stopped unexpectedly (${e.message}).`,
      };
    }
  }, [ask, exercise, start]);

  return { ...state, look, run, retry: start };
}
