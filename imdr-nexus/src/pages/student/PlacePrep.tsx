import { useEffect, useMemo, useRef, useState } from "react";
import { Camera, CameraOff, Mic, MicOff, PhoneOff, Volume2, Loader2, Bot, User, Eye, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { askNexus } from "@/lib/nexusApi";

type Line = { speaker: "AI" | "You"; text: string; at: string };
const FIRST_QUESTION = "Welcome to your IMDR mock interview. Please introduce yourself and tell me about your academic background.";

const PlacePrep = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const startedAt = useRef<number>(Date.now());
  const [cameraOn, setCameraOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [question, setQuestion] = useState(FIRST_QUESTION);
  const [answer, setAnswer] = useState("");
  const [transcript, setTranscript] = useState<Line[]>([]);
  const [error, setError] = useState("");
  const [ended, setEnded] = useState(false);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    recognitionRef.current?.stop?.();
  }, []);

  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      void videoRef.current.play().catch(() => undefined);
    }
  }, [cameraOn]);

  const startCamera = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      setError("Camera access was blocked or unavailable. Allow camera permission in your browser and try again.");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getVideoTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOn(false);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Live speech recognition is not supported in this browser. Try the latest Google Chrome.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event: any) => {
      let finalText = "";
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const part = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += part;
        else interim += part;
      }
      if (finalText.trim()) {
        const clean = finalText.trim();
        setAnswer((current) => (current ? current + " " : "") + clean);
        setTranscript((current) => [...current, { speaker: "You", text: clean, at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
      }
      if (interim) setAnswer((current) => current.split(" [speaking:")[0] + " [speaking: " + interim + "]");
    };
    recognition.onerror = (event: any) => setError("Speech recognition: " + (event.error || "could not continue"));
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    try { recognition.start(); setListening(true); setError(""); }
    catch { setError("Microphone could not start. Check browser microphone permissions."); }
  };

  const stopListening = () => {
    recognitionRef.current?.stop?.();
    setListening(false);
    setAnswer((current) => current.replace(/ \[speaking:.*\]$/, ""));
  };

  const askNext = async () => {
    const cleanAnswer = answer.replace(/ \[speaking:.*\]$/, "").trim();
    if (!cleanAnswer || busy) return;
    setBusy(true);
    setError("");
    try {
      const next = await askNexus(`You are Sarah, a supportive placement interviewer for an IMDR PGDM student. Ask one concise, relevant follow-up interview question based on this answer. Do not evaluate yet. Candidate answer: ${cleanAnswer}`, [], "placeprep");
      setQuestion(next);
      setTranscript((current) => [...current, { speaker: "AI", text: next, at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
      setAnswer("");
      if ("speechSynthesis" in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(next));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate the next question.");
    } finally { setBusy(false); }
  };

  const wordCount = useMemo(() => (transcript.filter((line) => line.speaker === "You").map((line) => line.text).join(" ").match(/\b[\w']+\b/g) || []).length, [transcript]);
  const fillerCount = useMemo(() => (transcript.filter((line) => line.speaker === "You").map((line) => line.text).join(" ").match(/\b(um+|uh+|erm|like|you know|basically)\b/gi) || []).length, [transcript]);
  const elapsed = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000));

  const endInterview = () => {
    stopListening();
    stopCamera();
    setEnded(true);
  };

  return (
    <div className="min-h-[calc(100vh-7rem)] flex flex-col xl:flex-row bg-background gap-4">
      <section className="flex-1 min-w-0 flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div><h1 className="text-2xl font-bold">PlacePrep AI</h1><p className="text-sm text-muted-foreground">Practice interviews with live browser camera and speech transcription.</p></div>
          <span className={`text-xs px-3 py-1 rounded-full ${ended ? "bg-muted" : "bg-primary/10 text-primary"}`}>{ended ? "Interview ended" : listening ? "Listening to your answer" : "Ready to practice"}</span>
        </div>
        <div className="relative min-h-[360px] flex-1 rounded-xl overflow-hidden bg-slate-950 border border-border">
          {cameraOn ? <video ref={videoRef} autoPlay muted playsInline className="w-full h-full min-h-[360px] object-cover" /> : <div className="min-h-[360px] h-full flex flex-col items-center justify-center text-slate-300 gap-3"><CameraOff className="w-12 h-12 opacity-60" /><p>Camera is off</p><p className="text-xs text-slate-400">Your video stays in this browser session.</p></div>}
          <div className="absolute top-4 left-4 rounded-full bg-black/60 text-white text-xs px-3 py-2 flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${listening ? "bg-red-500 animate-pulse" : "bg-slate-400"}`} />{listening ? "Listening" : "Not recording"}</div>
          <div className="absolute bottom-4 right-4 rounded-lg border border-white/20 bg-slate-900/90 p-3 text-white max-w-[260px]"><div className="flex items-center gap-2 text-sm font-semibold"><Bot className="w-4 h-4 text-primary" /> Sarah · AI Interviewer</div><p className="text-xs mt-1 text-slate-300">“{question}”</p><Button size="sm" variant="secondary" className="mt-2 h-8" onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(question))}><Volume2 className="w-3 h-3 mr-1" /> Read question</Button></div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-border p-4">
          <Button variant={cameraOn ? "secondary" : "default"} onClick={cameraOn ? stopCamera : startCamera} disabled={ended}>{cameraOn ? <CameraOff className="w-4 h-4 mr-2" /> : <Camera className="w-4 h-4 mr-2" />}{cameraOn ? "Stop camera" : "Start camera"}</Button>
          <Button variant={listening ? "destructive" : "secondary"} onClick={listening ? stopListening : startListening} disabled={ended}>{listening ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}{listening ? "Stop microphone" : "Start answer"}</Button>
          <Button onClick={askNext} disabled={busy || !answer.trim() || ended}>{busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MessageSquare className="w-4 h-4 mr-2" />}Submit answer & next question</Button>
          <Button variant="destructive" onClick={endInterview} disabled={ended}><PhoneOff className="w-4 h-4 mr-2" />End interview</Button>
        </div>
        {error && <div role="alert" className="rounded-lg bg-destructive/10 text-destructive text-sm p-3">{error}</div>}
        <div className="rounded-xl border border-border p-4"><h2 className="font-semibold mb-2">Your answer / live transcript</h2><textarea className="w-full min-h-24 resize-y bg-muted/30 rounded-lg p-3 text-sm outline-none" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Start your microphone or type your answer here…" disabled={ended} /></div>
      </section>
      <aside className="w-full xl:w-80 shrink-0 space-y-4">
        <h2 className="text-lg font-bold">Live Feedback</h2>
        <div className="grid grid-cols-2 xl:grid-cols-1 gap-3">
          <div className="rounded-xl border border-border p-4"><div className="flex gap-2 items-center text-sm font-medium"><MessageSquare className="w-4 h-4 text-primary" /> Words captured</div><p className="text-2xl font-bold mt-2">{wordCount}</p><p className="text-xs text-muted-foreground">From browser speech transcript</p></div>
          <div className="rounded-xl border border-border p-4"><div className="flex gap-2 items-center text-sm font-medium"><Volume2 className="w-4 h-4 text-primary" /> Filler words</div><p className="text-2xl font-bold mt-2">{fillerCount}</p><p className="text-xs text-muted-foreground">Um, uh, erm, like, you know, basically</p></div>
          <div className="rounded-xl border border-border p-4"><div className="flex gap-2 items-center text-sm font-medium"><Eye className="w-4 h-4 text-primary" /> Eye contact</div><p className="text-sm mt-2 text-muted-foreground">Not analysed yet. A face-landmark model is required for a reliable estimate.</p></div>
          <div className="rounded-xl border border-border p-4"><div className="text-sm font-medium">Interview duration</div><p className="text-2xl font-bold mt-2">{elapsed} min</p><p className="text-xs text-muted-foreground">Approximate session duration</p></div>
        </div>
        <div className="rounded-xl border border-border p-4"><h3 className="font-semibold mb-3">Live Transcript</h3><div className="space-y-3 max-h-72 overflow-y-auto">{transcript.length === 0 ? <p className="text-sm text-muted-foreground">Your recognised speech and interview questions will appear here.</p> : transcript.map((line, i) => <div key={i} className="flex gap-2 text-sm"><span className="mt-0.5">{line.speaker === "AI" ? <Bot className="w-4 h-4 text-primary" /> : <User className="w-4 h-4" />}</span><div><p className="text-xs text-muted-foreground">{line.speaker} · {line.at}</p><p>{line.text}</p></div></div>)}</div></div>
      </aside>
    </div>
  );
};

export default PlacePrep;
