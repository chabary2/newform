import { ExternalLink } from 'lucide-react';

const YOUTUBE_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=YOUR_PLAYLIST_ID';

export function SuccessScreen() {
  return (
    <div className="space-y-8 text-center">
      <div>
        <h2 className="text-3xl font-semibold text-white mb-3">Acesso liberado.</h2>
        <p className="text-gray-400 text-lg">
          Clique abaixo para assistir o treinamento no YouTube.
        </p>
      </div>

      <a
        href={YOUTUBE_PLAYLIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-slate-600 hover:bg-slate-500 text-white font-medium px-8 py-4 rounded-lg transition-all w-full justify-center"
      >
        Abrir playlist do YouTube
        <ExternalLink className="w-5 h-5" />
      </a>
    </div>
  );
}
