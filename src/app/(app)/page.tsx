"use client";

import { useState, useEffect, useRef, lazy, Suspense } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { videoInfoCache } from "@/lib/videoInfoCache";
import { useDownloadStore } from "@/store/download.store";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { AdSlot } from "@/components/AdSlot";
import { UrlInput } from "@/components/downloader/UrlInput";

const VideoInfoCard = lazy(() => import("@/components/downloader/VideoInfo").then(m => ({ default: m.VideoInfoCard })));
const FormatSelector = lazy(() => import("@/components/downloader/FormatSelector").then(m => ({ default: m.FormatSelector })));

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.87a8.27 8.27 0 0 0 4.84 1.55V6.98a4.85 4.85 0 0 1-1.07-.29z" /></svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
);
const PinterestIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.592 0 12.017 0z" /></svg>
);

const PLATFORMS = [
  { name: "TikTok",   Icon: TikTokIcon,    color: "text-foreground", shadow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]", glow: "group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" },
  { name: "Twitter",  Icon: TwitterIcon,   color: "text-sky-400",    shadow: "hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]", glow: "group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" },
  { name: "Instagram",Icon: InstagramIcon, color: "text-pink-500",   shadow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]", glow: "group-hover:drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]" },
  { name: "Facebook", Icon: FacebookIcon,  color: "text-blue-500",   shadow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]", glow: "group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" },
  { name: "Pinterest",Icon: PinterestIcon, color: "text-red-500",    shadow: "hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]", glow: "group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" },
];

const FEATURES = [
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    title: "Instant & Fast",
    desc: "Direct download via your browser or IDM. No waiting, no queues.",
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    title: "Safe & Private",
    desc: "No tracking, no data collection. Your downloads stay yours.",
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    title: "Multiple Formats",
    desc: "Choose from MP4 in various resolutions or audio-only M4A.",
  },
];

const extractVideoMetadata = (url: string): Promise<{ duration: number; thumbnail: string | null }> => {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.src = url;
    video.muted = true;
    video.playsInline = true;

    const timeout = setTimeout(() => {
      resolve({ duration: 0, thumbnail: null });
    }, 5000);

    video.addEventListener("loadeddata", () => {
      clearTimeout(timeout);
      let thumbnail = null;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          thumbnail = canvas.toDataURL("image/jpeg");
        }
      } catch (e) {
        console.warn("Could not generate thumbnail due to CORS error", e);
      }
      resolve({
        duration: video.duration && !isNaN(video.duration) ? Math.floor(video.duration) : 0,
        thumbnail
      });
    });

    video.addEventListener("error", () => {
      clearTimeout(timeout);
      resolve({ duration: 0, thumbnail: null });
    });
    
    video.load();
  });
};

export default function HomePage() {
  const [url, setUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const store = useDownloadStore();
  const isLoading = store.step === "loading-info";

  useEffect(() => { return () => store.reset(); }, []);

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text");
    if (pasted && pasted.startsWith("http")) {
      setUrl(pasted);
      fetchInfo(pasted);
    }
  };

  const fetchInfo = async (videoUrl: string) => {
    if (!videoUrl.trim()) return;
    store.setError("");
    store.setVideoInfo(null);
    // ── 0. Temporarily disable YouTube ───────────────────────
    if (videoUrl.toLowerCase().includes("youtube.com") || videoUrl.toLowerCase().includes("youtu.be")) {
      store.setError("YouTube downloads are temporarily disabled due to server restrictions.");
      store.setStep("idle");
      return;
    }
    // ── 0.5. Shabakaty Intranet Bypass ────────────────────────
    // Since Render servers are outside Iraq, they can't access Shabakaty.
    // We bypass the backend entirely and pass the link directly to the user's browser.
    if (videoUrl.toLowerCase().includes("shabakaty.com") && videoUrl.toLowerCase().includes(".mp4")) {
      store.setStep("loading-info");
      
      const { duration, thumbnail } = await extractVideoMetadata(videoUrl);
      
      const realData = {
        title: "Shabakaty Movie/Series",
        thumbnail: thumbnail || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=640&auto=format&fit=crop", // Cinematic placeholder
        duration: duration || 0,
        platform: "shabakaty",
        uploader: "EarthLink Network",
        _via_invidious: false,
        formats: [
          {
            formatId: "direct",
            ext: "mp4",
            quality: "Original",
            filesize: 0,
            hasVideo: true,
            hasAudio: true,
            url: videoUrl,
            requiresMerge: false
          }
        ]
      };
      videoInfoCache.set(videoUrl, realData);
      store.setVideoInfo(realData);
      return;
    }

    // ── 1. Check frontend in-memory cache first ──────────────
    const clientCached = videoInfoCache.get(videoUrl);
    if (clientCached) {
      store.setVideoInfo(clientCached);
      return;
    }

    // ── 2. Call the server (which checks Redis, then yt-dlp) ─
    store.setStep("loading-info");
    try {
      const res = await api.post("/download/info", { url: videoUrl });
      const data = res.data.data;
      // isNSFW flag comes from the backend response
      if (data.isNSFW) store.setIsNSFW(true);
      videoInfoCache.set(videoUrl, data);
      store.setVideoInfo(data);
    } catch (err: any) {
      const backendMsg = err.response?.data?.message || "";
      const networkMsg = err.message || "";
      const errorStr = (backendMsg || networkMsg).toLowerCase();

      if (errorStr.includes("private") || errorStr.includes("restricted") || errorStr.includes("deleted") || errorStr.includes("login") || errorStr.includes("logged-in")) {
        store.setIsNSFW(true);
        store.setVideoInfo({
          title: "Restricted Content",
          thumbnail: "",
          duration: 0,
          platform: "",
          formats: []
        });
      } else {
        let displayError = backendMsg || networkMsg || "Could not fetch video info. Please check the link and try again.";
        if (errorStr.includes("timeout")) {
          displayError = "Connection timed out. Please check the link and try again.";
        }
        store.setError(displayError);
      }
    }
  };

  const handleDownloadClick = (fmt: any) => {
    if (!fmt.url && !fmt.requiresMerge) { store.setError("No direct link available."); return; }
    executeDownload(fmt);
  };

  const handleCancel = async () => {
    const taskId = store.taskProgress?.taskId;
    if (!taskId) return;
    try {
      await api.post(`/download/cancel/${taskId}`);
    } catch {
      // Proceed with local cleanup even if server request fails
    }
    store.cancelDownload(taskId);
    toast.info("Download cancelled");
  };

  const downloadToDevice = async (videoUrl: string, title: string) => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    
    if (isIOS && navigator.share && navigator.canShare) {
      const loadingId = toast.loading("Preparing video for Gallery... Please wait.");
      try {
        const response = await fetch(videoUrl);
        if (!response.ok) throw new Error("Network error");
        const blob = await response.blob();
        const file = new File([blob], `${title.replace(/[^a-zA-Z0-9]/g, '_')}.mp4`, { type: 'video/mp4' });
        
        if (navigator.canShare({ files: [file] })) {
          toast.dismiss(loadingId);
          await navigator.share({
            files: [file],
            title: title,
          });
          return;
        }
      } catch (e) {
        console.error("Web Share failed, falling back to standard download", e);
      } finally {
        toast.dismiss(loadingId);
      }
    }
    
    // Fallback or non-iOS
    window.location.href = videoUrl;
  };

  const executeDownload = async (fmt: any) => {

    api.post("/download/start", {
      url, format: fmt.ext, quality: fmt.quality, fileSize: fmt.filesize,
      title: store.videoInfo?.title, thumbnail: store.videoInfo?.thumbnail,
      platform: store.videoInfo?.platform, duration: store.videoInfo?.duration,
    }).catch(() => {});

    // ── DIRECT BYPASS (SHABAKATY) ──
    if (fmt.formatId === "direct" && fmt.url) {
      toast.success("Download ready!");
      downloadToDevice(fmt.url, store.videoInfo?.title || "video");
      return;
    }

    toast.info("Preparing your high-quality video...");
    try {
      const res = await api.post("/download/process-async", {
        url,
        formatId: fmt.formatId,
        quality: fmt.type === "audio" ? "audio" : fmt.label,
        title: store.videoInfo?.title || "video"
      });
      if (res.data.status === "success") {
        store.setTaskProgress({
          taskId: res.data.taskId,
          status: "preparing",
          percent: 0,
          speed: "",
          eta: ""
        });
      }
    } catch (err) {
      toast.error("Could not start download. Please try again.");
    }
  };

  useEffect(() => {
    if (!store.taskProgress?.taskId) return;

    let delay = 1000;
    let attempts = 0;
    const MAX_DELAY = 4000;
    const MAX_ATTEMPTS = 300;

    const poll = async () => {
      if (attempts >= MAX_ATTEMPTS) {
        store.setTaskProgress(null);
        toast.error("Download timed out. Please try again.");
        return;
      }
      attempts++;

      try {
        const res = await api.get(`/download/progress/${store.taskProgress!.taskId}`);
        if (res.data.status === "success") {
          const task = res.data.data;
          store.setTaskProgress({ taskId: store.taskProgress!.taskId, ...task });

          if (task.status === "done") {
            store.setTaskProgress(null);
            toast.success("Download ready!");

            if (task.isDirectUrl) {
              // Force direct URLs through proxy to get Content-Disposition: attachment
              const payload = btoa(unescape(encodeURIComponent(JSON.stringify({
                url: task.filePath,
                ext: "mp4",
                title: store.videoInfo?.title || "Snaptio_Video",
                requiresMerge: true // forces the proxy to pipe as attachment
              }))));
              downloadToDevice(`${api.defaults.baseURL}/download/proxy?data=${payload}`, store.videoInfo?.title || "Snaptio_Video");
            } else {
              // Backend task files should already have Content-Disposition: attachment
              downloadToDevice(`${api.defaults.baseURL}/download/file-task/${store.taskProgress!.taskId}`, store.videoInfo?.title || "Snaptio_Video");
            }
            return;
          } else if (task.status === "error") {
            store.setTaskProgress(null);
            // Hide raw yt-dlp backend errors and show a friendly message
            toast.error("Failed to process this video. It may be restricted or unavailable.");
            return;
          }

          delay = Math.min(delay * 1.5, MAX_DELAY);
        }
      } catch (err) {
        console.error("Failed to poll progress", err);
      }

      timeoutId = setTimeout(poll, delay);
    };

    let timeoutId = setTimeout(poll, delay);
    return () => clearTimeout(timeoutId);
  }, [store.taskProgress?.taskId]);

  const formatDuration = (s: number) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
    return h > 0 ? `${h}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}` : `${m}:${String(sec).padStart(2,"0")}`;
  };

  const getFilteredFormats = () => {
    const formats = store.videoInfo?.formats || [];
    const out: any[] = [];
    const seen = new Set();
    formats.forEach((fmt: any) => {
      if (fmt.hasVideo === false && fmt.hasAudio !== false) {
        if (!seen.has("audio")) { seen.add("audio"); out.push({ ...fmt, label: "Audio Only", sublabel: fmt.ext.toUpperCase(), type: "audio" }); }
      } else if (fmt.hasVideo !== false) {
        const q = fmt.quality || "normal";
        const label = fmt.hasAudio === false ? `${q} (Muted)` : q;
        if (!seen.has(label)) { seen.add(label); out.push({ ...fmt, label, sublabel: fmt.ext.toUpperCase(), type: "video" }); }
      }
    });
    out.sort((a, b) => a.type !== b.type ? (a.type === "video" ? -1 : 1) : parseInt(b.quality) - parseInt(a.quality));
    return out;
  };

  return (
    <div className="w-full flex flex-col items-center justify-start min-h-screen pt-12 md:pt-24 px-4 pb-20">
      
      <div className="w-full max-w-[1400px] flex justify-center gap-4 lg:gap-8">
        
        {/* Left Skyscraper Ad */}
        <div className="hidden xl:flex flex-col pt-32 w-[160px] flex-shrink-0">
          <div className="sticky top-32">
            <AdSlot width="160" height="600" adKey="3d845eea6e9e360e7e680dd6fcbf7598" />
          </div>
        </div>

        <div className="w-full max-w-4xl flex flex-col items-center text-center flex-1">

        {/* ── HERO TEXT ── */}
        {store.step !== "info" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 sm:mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Free · No signup · No limits
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
              Download Any
              <span className="relative inline-block mx-3">
                <span className="text-primary italic font-serif">Video</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0 6 Q50 0 100 5 Q150 10 200 4" stroke="currentColor" strokeWidth="2.5" fill="none" className="text-primary/40" strokeLinecap="round" />
                </svg>
              </span>
              <br />in Seconds
            </h1>
            <p className="text-muted-foreground text-sm sm:text-lg md:text-xl max-w-lg mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
              Paste a link from TikTok, Twitter, Instagram &amp; more — pick your quality and download instantly.
            </p>
          </div>
        )}

        {/* ── SEARCH BAR ── */}
        <UrlInput
          url={url}
          isLoading={isLoading}
          error={store.error}
          onUrlChange={setUrl}
          onPaste={handlePaste}
          onFetch={fetchInfo}
          onClear={() => { setUrl(""); store.reset(); inputRef.current?.focus(); }}
        />

        {/* ── PLATFORMS ── */}
        {store.step !== "info" && (
          <div className="flex flex-col items-center gap-4 mb-12 animate-in fade-in duration-500">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Supported Platforms</span>
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
              {PLATFORMS.map(({ name, Icon, color, shadow, glow }) => (
                <div key={name} className={`group flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/60 bg-card/30 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 ${shadow} cursor-default`}>
                  <div className={`transition-all duration-500 ${color} ${glow}`}>
                    <Icon />
                  </div>
                  <span className={`text-sm font-semibold tracking-wide transition-all duration-500 ${color} ${glow}`}>
                    {name}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-dashed border-border bg-transparent text-muted-foreground hover:text-foreground hover:border-primary/60 hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(var(--primary),0.3)] transition-all duration-500 hover:-translate-y-1 cursor-default">
                <span className="text-sm font-bold">+ 1,000 More</span>
              </div>
            </div>
          </div>
        )}

        {/* ── SKELETON ── */}
        {isLoading && (
          <div className="w-full max-w-2xl mx-auto mb-24 animate-in fade-in slide-in-from-top-4 duration-300 text-left">
            <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
              <div className="relative h-44 bg-muted overflow-hidden">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-2.5">
                  {[4, 3].map((w, i) => (
                    <div key={i} className={`relative h-5 bg-muted rounded-xl w-${w}/5 overflow-hidden`}>
                      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/8 to-transparent" style={{ animationDelay: `${i * 0.15}s` }} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  {[20, 16].map((w, i) => (
                    <div key={i} className={`relative h-6 w-${w} bg-muted rounded-full overflow-hidden`}>
                      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/8 to-transparent" style={{ animationDelay: `${0.3 + i * 0.1}s` }} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="relative h-[72px] bg-muted rounded-2xl overflow-hidden">
                      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/8 to-transparent" style={{ animationDelay: `${i * 0.1}s` }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-5 pt-2 border-t border-border flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin shrink-0" />
                Fetching video info, please wait…
              </div>
            </div>
          </div>
        )}

        {/* ── VIDEO INFO CARD ── */}
      {store.step === "info" && store.videoInfo && (
        <div className="w-full max-w-2xl mx-auto mb-24 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
            <Suspense fallback={<div className="h-48 sm:h-64 md:h-80 bg-muted animate-pulse" />}>
              <VideoInfoCard
                videoInfo={store.videoInfo}
                isNSFW={store.isNSFW}
                formatDuration={formatDuration}
              />
            </Suspense>
            <div className="p-6">
              <h2 className="text-lg font-bold mb-5 line-clamp-2 leading-snug">{store.videoInfo.title}</h2>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Select Quality</p>
              <div className="mb-6">
                <Suspense fallback={<div className="grid grid-cols-3 gap-2"><div className="h-20 bg-muted rounded-2xl animate-pulse" /><div className="h-20 bg-muted rounded-2xl animate-pulse" /></div>}>
                  <FormatSelector
                    formats={getFilteredFormats()}
                    isNSFW={store.isNSFW}
                    taskProgress={store.taskProgress}
                    onDownloadClick={handleDownloadClick}
                    onCancel={handleCancel}
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── FEATURES ── */}
      {store.step !== "info" && !isLoading && (
        <section className="px-4 py-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex flex-col gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">{f.icon}</div>
                <h3 className="font-bold text-base">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── HOW IT WORKS ── */}
      {store.step !== "info" && !isLoading && (
        <section className="px-4 py-16 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-2">How it works</h2>
          <p className="text-muted-foreground mb-12 text-sm">Three simple steps to download any video</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Paste the Link", desc: "Copy any video URL from TikTok, Instagram, or any supported platform and paste it in the search bar.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg> },
              { step: "02", title: "Choose Quality", desc: "Pick your preferred resolution — from 1080p down to 144p, or grab audio-only in M4A format.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg> },
              { step: "03", title: "Instant Download", desc: "Your browser starts downloading immediately. If you have IDM installed, it will be captured automatically.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg> },
            ].map((item) => (
              <div key={item.step} className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg group">
                <span className="absolute top-4 right-4 text-xs font-mono text-muted-foreground/40 font-bold">{item.step}</span>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">{item.icon}</div>
                <h3 className="font-bold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Close the center flex-1 column */}
      </div>

      {/* Right Skyscraper Ad */}
      <div className="hidden xl:flex flex-col pt-32 w-[160px] flex-shrink-0">
        <div className="sticky top-32">
          <AdSlot width="160" height="600" adKey="3d845eea6e9e360e7e680dd6fcbf7598" />
        </div>
      </div>
      
      {/* Close the flex row container */}
      </div>

      {/* ── FOOTER ── */}
      <footer className="relative border-t border-white/5 bg-background pt-16 pb-8 overflow-hidden mt-auto w-full">
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0 opacity-20" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2 space-y-4">
              <Logo className="mb-2" />
              <p className="text-muted-foreground max-w-sm">
                The ultimate tool to download videos from any platform instantly. Fast, secure, and completely free.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/blog" className="hover:text-primary transition-colors">Blog & Guides</Link></li>
                <li><Link href="/history" className="hover:text-primary transition-colors">History</Link></li>
                <li><Link href="/login" className="hover:text-primary transition-colors">Login / Register</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="/dmca" className="hover:text-primary transition-colors">DMCA</Link></li>
                <li><Link href="/developer" className="hover:text-primary transition-colors text-primary font-medium flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg> Developer</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-muted-foreground/60">
            <p>© 2026 Snaptio. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Built for lightning fast downloads.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
