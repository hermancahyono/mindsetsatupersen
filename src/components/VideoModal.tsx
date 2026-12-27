import React, { useEffect } from 'react';
import { Video } from '../types';
import { X, Youtube, ExternalLink, Play, Clock, Eye, Send } from 'lucide-react';
import { YOUTUBE_CHANNEL_URL, TELEGRAM_CONFIG } from '../data/siteConfig';
import { motion, AnimatePresence } from 'motion/react';

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

/** Ambil ID video YouTube dari URL watch/shorts/embed/live/youtu.be. */
function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') {
      return u.pathname.slice(1).split('/')[0] || null;
    }
    if (u.hostname.includes('youtube.com') || u.hostname.includes('youtube-nocookie.com')) {
      if (u.pathname === '/watch') return u.searchParams.get('v');
      const m = u.pathname.match(/^\/(shorts|embed|live)\/([^/?]+)/);
      if (m) return m[2];
    }
  } catch {
    // URL tidak valid → abaikan
  }
  return null;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  // Escape key & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && video) {
        onClose();
      }
    };
    if (video) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  const youtubeUrl = video?.youtubeUrl || YOUTUBE_CHANNEL_URL;
  const embedId = video ? getYouTubeVideoId(youtubeUrl) : null;

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto"
        >
          <motion.div
            key="video-modal-dialog"
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 360, mass: 0.7 }}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
            className="bg-slate-900 text-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-800 relative my-auto"
          >

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Tutup preview video"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Player Container */}
            <div className="relative aspect-video bg-black overflow-hidden">
              {embedId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${embedId}?autoplay=1&rel=0`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <>
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/40 to-transparent flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 bg-[#FF2B2B] text-white rounded-full flex items-center justify-center shadow-2xl mb-4 animate-pulse">
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white max-w-lg leading-snug">
                      {video.title}
                    </h3>

                    <p className="text-xs text-slate-300 mt-2 max-w-md">
                      Edukasi Keuangan YouTube @mindsetsatupersen05
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Modal Info Footer */}
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800 pb-3">
                <span className="bg-red-950 text-red-300 px-2.5 py-1 rounded-md font-bold uppercase border border-red-800">
                  {video.category}
                </span>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {video.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    {video.views}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {video.description}
              </p>

              {/* Primary Funnel CTA */}
              <a
                href={TELEGRAM_CONFIG.deepLinks.community}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-[#FF2B2B] hover:bg-[#D91D1D] text-white text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Diskusikan topik ini di Telegram →
              </a>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-2"
                >
                  <Youtube className="w-4 h-4 fill-current" />
                  Tonton di YouTube
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={onClose}
                  className="py-3 px-5 bg-slate-800/60 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700/70 transition-all"
                >
                  Tutup Preview
                </button>
              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
