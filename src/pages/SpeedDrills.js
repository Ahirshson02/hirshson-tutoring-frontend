import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable } from 'react-native';
import styles from '../styles/speedDrillsStyles';

const TARGET = 10; // correct answers needed to finish
const MIN = 1;
const MAX = 12;

const OPERATIONS = [
  { key: 'add', label: 'Addition', symbol: '+' },
  { key: 'sub', label: 'Subtraction', symbol: '−' },
  { key: 'mul', label: 'Multiplication', symbol: '×' },
  { key: 'div', label: 'Division', symbol: '÷' },
];

/* ---------- Problem generation ---------- */

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// 1..12, or -12..-1 about half the time when negatives are on
const randOperand = (negatives) => {
  const n = randInt(MIN, MAX);
  return negatives && Math.random() < 0.5 ? -n : n;
};

const fmt = (n) => (n < 0 ? `−${-n}` : `${n}`);
const fmtRight = (n) => (n < 0 ? `(−${-n})` : `${n}`); // "5 − (−3)" reads better than "5 − −3"

// Generates ONE problem. Always returns an integer answer.
function generateProblem(opKeys, negatives) {
  const key = opKeys[randInt(0, opKeys.length - 1)];
  const symbol = OPERATIONS.find((o) => o.key === key).symbol;
  const a = randOperand(negatives);
  const b = randOperand(negatives);
  let left = a;
  let answer;

  switch (key) {
    case 'add':
      answer = a + b;
      break;
    case 'sub':
      // Without negatives, order the terms so the result is never below zero
      if (!negatives && b > a) {
        left = b;
        answer = b - a;
        return { text: `${fmt(left)} ${symbol} ${fmtRight(a)}`, answer };
      }
      answer = a - b;
      break;
    case 'mul':
      answer = a * b;
      break;
    case 'div':
      // Build it backwards from a times-table fact so the quotient is always whole:
      // pick the quotient (a) and divisor (b), then the dividend is a * b.
      answer = a;
      left = a * b;
      break;
    default:
      break;
  }
  return { text: `${fmt(left)} ${symbol} ${fmtRight(b)}`, answer };
}

// Accepts "-5", "−5" (unicode minus) or "5". Returns null for anything else.
function parseAnswer(raw) {
  const t = raw.trim().replace(/[−–]/g, '-');
  return /^-?\d+$/.test(t) ? Number(t) : null;
}

// 12.34s -> "12.3 seconds", 75.2s -> "1:15.2"
function formatTime(ms) {
  const total = ms / 1000;
  if (total < 60) return `${total.toFixed(1)} seconds`;
  const m = Math.floor(total / 60);
  const sec = (total - m * 60).toFixed(1).padStart(4, '0');
  return `${m}:${sec}`;
}

/* ---------- Small UI pieces ---------- */

function Chip({ label, selected, optional, onPress }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ hovered }) => [
        styles.chip,
        optional && !selected && styles.chipOptional,
        hovered && !selected && styles.chipHover,
        selected && styles.chipOn,
      ]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextOn]}>{label}</Text>
    </Pressable>
  );
}

/* ---------- Page ---------- */

export default function SpeedDrills() {
  const [phase, setPhase] = useState('setup'); // 'setup' | 'running' | 'done'
  const [selected, setSelected] = useState(['add']);
  const [negatives, setNegatives] = useState(false);
  const [problem, setProblem] = useState(null);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [elapsed, setElapsed] = useState(0); // live stopwatch, ms
  const [finalMs, setFinalMs] = useState(0); // locked-in result, ms
  const [wrong, setWrong] = useState(false);

  const inputRef = useRef(null);
  const startTime = useRef(0);
  const wrongTimer = useRef(null);

  // Stopwatch: derive elapsed time from a fixed start time so it can't drift
  useEffect(() => {
    if (phase !== 'running') return undefined;
    const id = setInterval(() => setElapsed(Date.now() - startTime.current), 100);
    return () => clearInterval(id);
  }, [phase]);

  // Keep the cursor in the answer field for every new problem
  useEffect(() => {
    if (phase === 'running') inputRef.current?.focus();
  }, [phase, problem]);

  useEffect(() => () => clearTimeout(wrongTimer.current), []);

  const toggleOp = (key) =>
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  const start = () => {
    setScore(0);
    setAttempts(0);
    setInput('');
    setWrong(false);
    setElapsed(0);
    setFinalMs(0);
    setProblem(generateProblem(selected, negatives)); // generated on demand, one at a time
    startTime.current = Date.now();
    setPhase('running');
  };

  const backToSettings = () => {
    clearTimeout(wrongTimer.current);
    setWrong(false);
    setInput('');
    setPhase('setup');
  };

  const nextProblem = () => {
    const newScore = score + 1;
    setScore(newScore);
    setInput('');
    if (newScore >= TARGET) {
      setFinalMs(Date.now() - startTime.current); // stop the clock on the exact answer
      setPhase('done');
      return;
    }
    setProblem(generateProblem(selected, negatives));
  };

  const onChangeText = (text) => {
    if (phase === 'running') setInput(text);
  };

  // Enter checks the answer: correct moves on, wrong clears the field and stays put
  const onSubmit = () => {
    if (phase !== 'running' || input.trim() === '') return;
    setAttempts((a) => a + 1);
    if (parseAnswer(input) === problem.answer) {
      nextProblem();
      return;
    }
    setInput('');
    setWrong(true);
    clearTimeout(wrongTimer.current);
    wrongTimer.current = setTimeout(() => setWrong(false), 400);
    inputRef.current?.focus();
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          {phase === 'setup' && (
            <>
              <Text style={styles.h2}>Pick your operations</Text>
              <View style={styles.chipRow}>
                {OPERATIONS.map((o) => (
                  <Chip key={o.key} label={o.label} selected={selected.includes(o.key)} onPress={() => toggleOp(o.key)} />
                ))}
                <Chip label="Include negatives" optional selected={negatives} onPress={() => setNegatives((v) => !v)} />
              </View>
              <Text style={styles.note}>
                Numbers run from {MIN} to {MAX}. Get {TARGET} correct as fast as you can. The clock starts when you press Start.
                Type your answer and press Enter to check it. A wrong answer clears the field so you can try again.
              </Text>
              <Pressable
                accessibilityRole="button"
                disabled={selected.length === 0}
                onPress={start}
                style={({ hovered }) => [styles.cta, selected.length === 0 && styles.ctaDisabled, hovered && selected.length > 0 && { backgroundColor: '#F0A055' }]}
              >
                <Text style={styles.ctaText}>Start</Text>
              </Pressable>
            </>
          )}

          {phase === 'running' && problem && (
            <>
              <View style={styles.statusRow}>
                <Text style={styles.status}>Solved: {score} / {TARGET}</Text>
                {/* <Text style={styles.timer}>{(elapsed / 1000).toFixed(1)}s</Text> */}
              </View>
              <Text style={styles.problem} accessibilityLiveRegion="polite">{problem.text}</Text>
              <TextInput
                ref={inputRef}
                value={input}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmit}
                blurOnSubmit={false}
                autoFocus
                autoCorrect={false}
                autoCapitalize="none"
                keyboardType="numbers-and-punctuation"
                returnKeyType="done"
                accessibilityLabel="Your answer"
                style={[styles.input, wrong && styles.inputWrong]}
              />
              <Text style={styles.hint}>{wrong ? 'Not quite, try again.' : 'Press Enter to check'}</Text>
              <View style={styles.controls}>
                <Pressable accessibilityRole="button" onPress={start} style={({ hovered }) => [styles.controlBtn, hovered && styles.chipHover]}>
                  <Text style={styles.controlBtnText}>Restart</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={backToSettings} style={({ hovered }) => [styles.controlBtn, hovered && styles.chipHover]}>
                  <Text style={styles.controlBtnText}>Settings</Text>
                </Pressable>
              </View>
            </>
          )}

          {phase === 'done' && (
            <>
              <Text style={styles.resultText}>
                You got {TARGET} correct in {formatTime(finalMs)}!
              </Text>
              <Text style={styles.note}>
                Accuracy: {attempts === 0 ? 0 : Math.round((score / attempts) * 100)}%
                {' '}({score} correct out of {attempts} {attempts === 1 ? 'answer' : 'answers'})
              </Text>
              <View style={styles.resultActions}>
                <Pressable accessibilityRole="button" onPress={start} style={({ hovered }) => [styles.cta, hovered && { backgroundColor: '#F0A055' }]}>
                  <Text style={styles.ctaText}>Try again</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => setPhase('setup')} style={styles.ctaSecondary}>
                  <Text style={styles.ctaSecondaryText}>Change settings</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}