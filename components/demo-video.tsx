"use client";

import Image from "next/image";
import { useState } from "react";
import type { DemoVideo as Video } from "@/content/site";
import { Icon } from "./icons";

/** The video only loads once the visitor presses play. */
export function DemoVideo({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
      {playing && "file" in video.source ? (
        <video
          src={video.source.file}
          poster={video.poster}
          aria-label={video.title}
          controls
          autoPlay
          muted
          playsInline
          className="absolute inset-0 size-full bg-black"
        />
      ) : playing && "loomId" in video.source ? (
        <iframe
          src={`https://www.loom.com/embed/${encodeURIComponent(video.source.loomId)}?autoplay=1`}
          title={video.title}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full">
          <Image src={video.poster} alt="" fill className="object-cover" />
          <span className="glass glass-press absolute top-1/2 left-1/2 flex -translate-1/2 items-center gap-2 rounded-full py-3 pr-6 pl-5 font-medium whitespace-nowrap">
            <Icon name="play" />
            Play demo
          </span>
          <span className="sr-only">{video.title}</span>
        </button>
      )}
    </div>
  );
}
