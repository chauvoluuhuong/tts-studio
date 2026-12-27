import { useRef, useState, type CSSProperties } from "react";
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { IconButton } from "@/components/ui/icon-button-clean";
import { seconds } from "../format";

export function Player({ src, length, label }: { src: string; length: number; label: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  const [total, setTotal] = useState(length);

  const toggle = () => {
    const el = audio.current!;
    if (el.paused) el.play().then(() => setFailed(false), () => setFailed(true));
    else el.pause();
  };
  const seek = (to: number) => { audio.current!.currentTime = to; setAt(to); };

  return (
    <div className="player">
      <audio
        ref={audio}
        src={src}
        preload={length ? "none" : "metadata"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => seek(0)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { if (Number.isFinite(e.currentTarget.duration)) setTotal(e.currentTarget.duration); }}
      />
      <IconButton variant="secondary" icon={playing ? PauseIcon : PlayIcon} label={playing ? "Dừng" : `Nghe ${label}`} title="" onClick={toggle} />
      <input
        type="range"
        className="seek"
        aria-label="Vị trí phát"
        aria-valuetext={`${seconds(at)} trên ${seconds(total)}`}
        min={0}
        max={total || 1}
        step={0.1}
        value={Math.min(at, total || 1)}
        style={{ "--at": `${total ? (at / total) * 100 : 0}%` } as CSSProperties}
        onChange={(e) => seek(Number(e.target.value))}
      />
      <time>{failed ? "Không phát được" : `${seconds(at)} / ${seconds(total)}`}</time>
    </div>
  );
}
