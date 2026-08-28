import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mic, Square, Upload, Copy, Download, Loader2, Clock } from "lucide-react";
import AppShell from "../components/AppShell.jsx";

export default function VoiceToText() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [transcribing, setTranscribing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [history, setHistory] = useState([
    { name: "Team standup notes", duration: "2:14", time: "Yesterday" },
    { name: "Client call recap", duration: "5:32", time: "2 days ago" },
  ]);
  const timerRef = useRef(null);

  const startRecording = () => {
    setRecording(true);
    setSeconds(0);
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stopRecording = () => {
    setRecording(false);
    clearInterval(timerRef.current);
    runTranscription(`recording-${Date.now()}`, formatTime(seconds));
  };

  const runTranscription = (name, duration) => {
    setTranscribing(true);
    setTimeout(() => {
      setTranscript(
        "This is a placeholder transcript. Connect this page to a speech-to-text API (e.g. POST /api/ai/voice-to-text) to transcribe real audio here — the recorded or uploaded audio blob would be sent as multipart form data."
      );
      setHistory((h) => [{ name, duration, time: "Just now" }, ...h].slice(0, 8));
      setTranscribing(false);
    }, 1200);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    runTranscription(file.name, "—");
  };

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm">
          <Mic size={20} />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold">Voice to Text</h1>
          <p className="text-sm text-white/50">Convert voice recordings into accurate, editable text.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card flex flex-col items-center gap-5 p-6">
          <motion.button
            onClick={recording ? stopRecording : startRecording}
            animate={recording ? { scale: [1, 1.06, 1] } : {}}
            transition={{ repeat: recording ? Infinity : 0, duration: 1.2 }}
            className={`flex h-24 w-24 items-center justify-center rounded-full shadow-glow transition ${
              recording ? "bg-red-500" : "bg-brand-gradient"
            }`}
          >
            {recording ? <Square size={26} fill="white" /> : <Mic size={30} />}
          </motion.button>

          <div className="text-center">
            <p className="font-mono text-2xl font-bold tabular-nums">{formatTime(seconds)}</p>
            <p className="text-xs text-white/50">{recording ? "Recording..." : "Tap to start recording"}</p>
          </div>

          <div className="flex w-full items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] uppercase text-white/30">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-4 text-xs text-white/50 transition hover:border-brand-violet/40 hover:text-white">
            <Upload size={14} /> Upload audio file
            <input type="file" accept="audio/*" className="hidden" onChange={handleUpload} />
          </label>

          {history.length > 0 && (
            <div className="w-full">
              <p className="mb-2 text-xs font-medium text-white/50">History</p>
              <div className="space-y-1.5">
                {history.map((h, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs">
                    <span className="truncate text-white/60">{h.name}</span>
                    <span className="ml-2 flex shrink-0 items-center gap-1 text-white/35">
                      <Clock size={10} /> {h.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-card flex flex-col p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Transcript</h3>
            {transcript && (
              <div className="flex gap-2">
                <button onClick={() => navigator.clipboard.writeText(transcript)} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Copy size={12} /> Copy
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 hover:text-white">
                  <Download size={12} /> Export
                </button>
              </div>
            )}
          </div>
          <div className="min-h-[280px] flex-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm leading-relaxed text-white/75">
            {transcribing ? (
              <div className="flex h-full items-center justify-center gap-2 text-white/40">
                <Loader2 size={16} className="animate-spin" /> Transcribing audio...
              </div>
            ) : (
              transcript || <span className="text-white/30">Your transcript will appear here after recording or uploading audio.</span>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
