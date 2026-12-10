import { useState } from 'react';
import type { VideoScript } from '../../types/domain';
import { VIDEO_SOURCES } from '../../data/videoSources';
import { BTN_SECONDARY, Card } from './ui';

export function VideoPlayer({ video }: { video: VideoScript }) {
  const [index, setIndex] = useState(0);
  const url = VIDEO_SOURCES[video.id];
  if (url) return /\.mp4(?:[?#]|$)/i.test(url)
    ? <video className="w-full rounded-xl" controls preload="metadata" src={url} aria-label={video.title} />
    : <a className={BTN_SECONDARY} href={url} target="_blank" rel="noreferrer">Abrir video</a>;
  const scene = video.scenes[index];
  return <Card className="space-y-3">
    <p className="text-sm font-semibold text-slate-600">Video pendiente de producción</p>
    <div className="rounded-xl bg-[#EFF6FF] p-4" aria-live="polite">
      <p className="text-xs text-slate-600">Cápsula · {index + 1} de {video.scenes.length}</p>
      <h3 className="my-2 font-bold">{scene.onScreenText}</h3>
      <p className="text-sm">{scene.narration}</p>
    </div>
    <div className="flex gap-2">
      <button className={BTN_SECONDARY} disabled={index === 0} onClick={() => setIndex(index - 1)}>Anterior</button>
      <button className={BTN_SECONDARY} disabled={index + 1 === video.scenes.length} onClick={() => setIndex(index + 1)}>Siguiente</button>
    </div>
  </Card>;
}
