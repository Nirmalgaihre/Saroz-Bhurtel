import React, { useState } from 'react';
import {
  Code,
  Code2,
  Cpu,
  Database,
  Facebook,
  FileCode,
  FileText,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Palette,
  PenTool,
  Server,
  Terminal,
  Twitter,
  Image as ImageIcon,
} from 'lucide-react';

const ICON_COMPONENTS: Record<string, React.ComponentType<{ className?: string }>> = {
  PenTool,
  Code2,
  Code,
  Layers,
  Database,
  Cpu,
  FileText,
  FileCode,
  Palette,
  Globe,
  Terminal,
  Server,
  Github,
  Linkedin,
  Facebook,
  Twitter,
  Mail,
};

export function DynamicIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const IconComp = ICON_COMPONENTS[name] || Layers;
  return <IconComp className={className} aria-hidden="true" />;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
}: {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/80 border border-slate-200 flex flex-col items-center justify-center px-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#003366] mb-3 shadow-xs">
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="text-sm font-semibold text-slate-700 font-display line-clamp-2 max-w-[22ch]">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
