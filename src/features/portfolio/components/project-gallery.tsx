'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Film, Play } from 'lucide-react';
import type { ProjectCover, ProjectMedia } from '@/content/projects/model';
import { withSiteBasePath } from '@/lib/site-path';
import { caseSectionHeading, primary, tertiary } from './editorial';
import { ProjectVisual } from './project-visual';
import { ScreenshotGallery } from './screenshot-gallery';

const stageSizes = '(min-width: 1280px) 1024px, 94vw';
type SourceVideo = Extract<ProjectMedia, { kind: 'video' | 'external-video' }>;

function isVideo(item: ProjectMedia): item is SourceVideo {
  return item.kind === 'video' || item.kind === 'external-video';
}

function getYouTubeId(href: string, provided?: string) {
  const idPattern = /^[\w-]{11}$/;
  if (provided && idPattern.test(provided)) return provided;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const [, segment, pathId] = url.pathname.split('/');
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be')
    return idPattern.test(segment ?? '') ? segment : null;
  if (!['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host))
    return null;
  const id =
    segment === 'watch'
      ? url.searchParams.get('v')
      : ['embed', 'shorts', 'live'].includes(segment)
        ? pathId
        : null;
  return id && idPattern.test(id) ? id : null;
}

function posterVisual(
  item: SourceVideo,
  cover?: ProjectCover,
): ProjectCover | undefined {
  return item.poster
    ? { kind: 'image', src: item.poster, alt: '', caption: item.caption }
    : cover?.kind === 'image'
      ? cover
      : undefined;
}

function Poster({ item, cover }: { item: SourceVideo; cover?: ProjectCover }) {
  const visual = posterVisual(item, cover);
  if (visual) {
    return <ProjectVisual visual={visual} sizes={stageSizes} thumbnail />;
  }
  return (
    <div className="grid size-full place-items-center bg-paper text-muted">
      <Film size={44} strokeWidth={1.4} aria-hidden="true" />
    </div>
  );
}

function YouTubeVideo({
  item,
  id,
  cover,
}: {
  item: Extract<SourceVideo, { kind: 'external-video' }>;
  id: string;
  cover?: ProjectCover;
}) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        title={item.caption}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
        ref={(frame) => {
          frame?.focus({ preventScroll: true });
        }}
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="block size-full border-0"
      />
    );
  }

  return (
    <div className="grid size-full place-items-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Poster item={item} cover={cover} />
        <div className="absolute inset-0 bg-paper/35" />
      </div>
      <button
        type="button"
        onClick={() => setPlaying(true)}
        className={`${primary} relative cursor-pointer`}
      >
        <Play size={18} aria-hidden="true" /> Reproducir video
      </button>
    </div>
  );
}

function VideoFrame({
  item,
  cover,
  youtubeId,
}: {
  item: SourceVideo;
  cover?: ProjectCover;
  youtubeId: string | null;
}) {
  if (item.kind === 'external-video') {
    return youtubeId ? (
      <YouTubeVideo item={item} id={youtubeId} cover={cover} />
    ) : (
      <div className="grid size-full place-items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Poster item={item} cover={cover} />
          <div className="absolute inset-0 bg-paper/35" />
        </div>
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${primary} relative`}
        >
          Ver video externo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    );
  }
  const poster = posterVisual(item, cover);
  const videoSource = withSiteBasePath(item.src);
  const posterSource =
    poster?.kind === 'image'
      ? typeof poster.src === 'string'
        ? withSiteBasePath(poster.src)
        : poster.src.src
      : undefined;
  return (
    <video
      controls
      playsInline
      preload="none"
      src={videoSource}
      poster={posterSource}
      aria-label={item.caption}
      className="block size-full bg-paper object-contain"
    >
      {item.captions && (
        <track
          default
          kind="captions"
          srcLang="es"
          label="Español"
          src={withSiteBasePath(item.captions)}
        />
      )}
      <a href={videoSource}>Abrir MP4</a>
    </video>
  );
}

function VideoFigure({
  item,
  cover,
  youtubeId,
}: {
  item: SourceVideo;
  cover?: ProjectCover;
  youtubeId: string | null;
}) {
  return (
    <figure
      data-reveal
      className="overflow-hidden rounded-xl border border-rule bg-surface"
    >
      <div
        className={`relative aspect-video w-full bg-surface ${youtubeId ? 'min-h-[200px]' : ''}`}
      >
        <VideoFrame item={item} cover={cover} youtubeId={youtubeId} />
      </div>
      {item.kind === 'external-video' && youtubeId && (
        <figcaption className="flex justify-end border-t border-rule px-3">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={tertiary}
          >
            Abrir en YouTube <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </figcaption>
      )}
    </figure>
  );
}

export function ProjectGallery({
  items,
  cover,
  galleryTitle,
  galleryDescription,
}: {
  items: ProjectMedia[];
  cover?: ProjectCover;
  galleryTitle?: string;
  galleryDescription?: string;
}) {
  const videos = items.filter(isVideo).map((item) => ({
    item,
    youtubeId:
      item.kind === 'external-video'
        ? getYouTubeId(item.href, item.youtubeId)
        : null,
  }));
  const primaryVideo =
    videos.find(({ item, youtubeId }) => item.kind === 'video' || youtubeId) ??
    videos[0];
  const otherVideos = videos.filter((video) => video !== primaryVideo);
  const visuals = items.filter((item): item is ProjectCover => !isVideo(item));
  const screenshots =
    visuals.length > 0
      ? visuals
      : cover && cover.kind !== 'diagram'
        ? [cover]
        : [];
  const videoHeading = useId();
  if (!primaryVideo && screenshots.length === 0) return null;

  return (
    <div className="max-w-5xl min-w-0 space-y-7 sm:space-y-10">
      {primaryVideo && (
        <section aria-labelledby={videoHeading} className="space-y-4">
          <h2 data-reveal id={videoHeading} className={caseSectionHeading}>
            Video
          </h2>
          <VideoFigure {...primaryVideo} cover={cover} />
          {otherVideos.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {otherVideos.map((video, index) => (
                <VideoFigure
                  key={`${video.item.caption}-${index}`}
                  {...video}
                  cover={cover}
                />
              ))}
            </div>
          )}
        </section>
      )}
      {screenshots.length > 0 && (
        <ScreenshotGallery
          screenshots={screenshots}
          title={galleryTitle}
          description={galleryDescription}
        />
      )}
    </div>
  );
}
