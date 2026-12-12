import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  CountMinSketch,
  type SketchDimensions,
} from "@/lib/count-min-sketch/CountMinSketch";
import { defaultSketchDimensions, simulatorLimits } from "./configuration";
import {
  SketchReference,
  type BucketAddress,
  type BucketSelection,
} from "./sketchReference";
import {
  resultCursor,
  stepDelay,
  traceWord,
  type Operation,
  type PlaybackSpeed,
  type PlaybackView,
} from "./playback";

function createSession(dimensions: SketchDimensions) {
  return {
    sketch: new CountMinSketch(dimensions),
    reference: new SketchReference(dimensions),
    recent: [] as readonly string[],
    queryWord: null as string | null,
    selectedBucket: null as BucketSelection | null,
  };
}

type Session = ReturnType<typeof createSession>;
type Matrix = ReturnType<CountMinSketch["snapshot"]>;

function readQuery({ sketch, reference, queryWord }: Session, matrix: Matrix) {
  if (queryWord === null) {
    return null;
  }

  const estimate = sketch.estimate(queryWord);
  const actual = reference.frequency(queryWord);

  return {
    word: queryWord,
    estimate,
    actual,
    error: Math.abs(estimate - actual),
    rows: sketch.getHashResults(queryWord).map((result) => ({
      ...result,
      count: matrix[result.rowIndex][result.bucketIndex],
    })),
  };
}

function readSketch(session: Session) {
  const { sketch, reference, recent, selectedBucket } = session;
  const matrix = sketch.snapshot();
  let occupied = 0;
  for (const row of matrix) {
    for (const count of row) {
      if (count > 0) occupied++;
    }
  }

  return {
    width: sketch.width,
    depth: sketch.depth,
    matrix,
    rowHashes: sketch.rowHashes,
    total: sketch.totalEvents,
    unique: reference.size,
    counterBytes: sketch.counterBytes,
    occupied,
    recent,
    query: readQuery(session, matrix),
    bucketSizes: reference.bucketSizes(),
    inspection: selectedBucket && {
      ...reference.inspect(selectedBucket),
      count: matrix[selectedBucket.rowIndex][selectedBucket.bucketIndex],
    },
  };
}

export type SketchView = ReturnType<typeof readSketch>;

const initialView = readSketch(createSession(defaultSketchDimensions));

interface PlaybackJob extends PlaybackView {
  readonly words: readonly string[];
  readonly status: "playing" | "paused";
}

function recordWord(session: Session, word: string): boolean {
  try {
    session.sketch.insert(word);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    // The controls validate tokens. A full counter stops further inserts.
    return false;
  }
  session.reference.record(word, session.sketch);
  session.recent = [...session.recent, word].slice(
    -simulatorLimits.recentWords,
  );
  return true;
}

function recordWords(session: Session, words: readonly string[]) {
  let inserted = 0;
  for (const word of words) {
    if (!recordWord(session, word)) break;
    inserted++;
  }
  return inserted;
}

export function useSketchSimulator() {
  const sessionRef = useRef<Session | null>(null);
  const jobRef = useRef<PlaybackJob | null>(null);
  const [view, setView] = useState(initialView);
  const [playback, setPlayback] = useState<PlaybackView | null>(null);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  function currentSession() {
    return (sessionRef.current ??= createSession(defaultSketchDimensions));
  }

  function publishJob(job: PlaybackJob) {
    jobRef.current = job;
    setPlayback(job);
  }

  function finish(job: PlaybackJob) {
    jobRef.current = null;
    const { trace, cursor, wordNumber, wordCount } = job;
    setPlayback({ trace, cursor, wordNumber, wordCount, status: "complete" });
  }

  function reset(dimensions: SketchDimensions) {
    jobRef.current = null;
    setPlayback(null);
    const session = createSession(dimensions);
    sessionRef.current = session;
    setView(readSketch(session));
  }

  function insert(words: readonly string[]) {
    if (jobRef.current) return null;
    setPlayback(null);
    const session = currentSession();
    const inserted = recordWords(session, words);
    setView(readSketch(session));
    return inserted;
  }

  function loadScenario(
    dimensions: SketchDimensions,
    words: readonly string[],
    query: string,
  ) {
    if (jobRef.current) return false;
    const session = createSession(dimensions);
    recordWords(session, words);
    session.queryWord = query;
    sessionRef.current = session;
    setPlayback(null);
    setView(readSketch(session));
    return true;
  }

  function inspectBucket(address: BucketAddress | null, page = 0) {
    const session = currentSession();
    session.selectedBucket = address && {
      rowIndex: address.rowIndex,
      bucketIndex: address.bucketIndex,
      page,
    };
    setView(readSketch(session));
  }

  function animate(operation: Operation, words: readonly string[]) {
    if (jobRef.current || !words.length) return false;
    const trace = traceWord(currentSession().sketch, operation, words[0]);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    publishJob({
      words,
      trace,
      cursor: 0,
      wordNumber: 1,
      wordCount: words.length,
      status: reducedMotion ? "paused" : "playing",
    });
    return true;
  }

  function commitWord(session: Session, job: PlaybackJob) {
    const { trace } = job;
    if (trace.operation === "query") {
      session.queryWord = trace.word;
    } else if (!trace.blocked) {
      recordWord(session, trace.word);
    }
  }

  function nextWord(session: Session, job: PlaybackJob): PlaybackJob {
    return {
      ...job,
      cursor: 0,
      wordNumber: job.wordNumber + 1,
      trace: traceWord(
        session.sketch,
        job.trace.operation,
        job.words[job.wordNumber],
      ),
    };
  }

  function advance(job: PlaybackJob) {
    const lastCursor = resultCursor(job.trace);
    if (job.cursor === lastCursor) {
      publishJob(nextWord(currentSession(), job));
      return;
    }

    const next = { ...job, cursor: job.cursor + 1 };
    if (next.cursor < lastCursor) {
      publishJob(next);
      return;
    }

    const session = currentSession();
    commitWord(session, next);
    setView(readSketch(session));
    if (next.wordNumber === next.wordCount || next.trace.blocked) {
      finish(next);
    } else {
      publishJob(next);
    }
  }

  function skip() {
    const job = jobRef.current;
    if (!job) return;
    const session = currentSession();
    let next =
      job.cursor === resultCursor(job.trace) ? nextWord(session, job) : job;
    // A word at its result step is already committed. Finish the remaining
    // words in order and publish a single matrix snapshot.
    for (;;) {
      commitWord(session, next);
      if (next.wordNumber === next.wordCount || next.trace.blocked) break;
      next = nextWord(session, next);
    }
    setView(readSketch(session));
    finish({ ...next, cursor: resultCursor(next.trace) });
  }

  function step() {
    const job = jobRef.current;
    if (job) advance({ ...job, status: "paused" });
  }

  function togglePlayback() {
    const job = jobRef.current;
    if (job)
      publishJob({
        ...job,
        status: job.status === "paused" ? "playing" : "paused",
      });
  }

  const onTick = useEffectEvent((expected: PlaybackView) => {
    const job = jobRef.current;
    // Playing, stepping and resetting all replace this identity.
    if (job && job === expected) advance(job);
  });

  useEffect(() => {
    if (playback?.status !== "playing") return;
    const timer = window.setTimeout(
      () => onTick(playback),
      stepDelay(playback, speed),
    );
    return () => window.clearTimeout(timer);
  }, [playback, speed]);

  useLayoutEffect(() => {
    return () => {
      // Next can preserve this route while hiding it. Keep the sketch and
      // cursor, but let the operator explicitly resume playback on return.
      const job = jobRef.current;
      if (job?.status === "playing") {
        const paused = { ...job, status: "paused" } as const;
        jobRef.current = paused;
        setPlayback(paused);
      }
    };
  }, []);

  return {
    view,
    reset,
    insert,
    loadScenario,
    inspectBucket,
    animate,
    playback,
    speed,
    setSpeed,
    step,
    togglePlayback,
    skip,
  };
}
