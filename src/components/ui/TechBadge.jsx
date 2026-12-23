import { useState } from 'react';
import { Code2, Sparkles } from 'lucide-react';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_ICON_URLS = {
  html: `${DEVICON}/html5/html5-original.svg`,
  html5: `${DEVICON}/html5/html5-original.svg`,
  css: `${DEVICON}/css3/css3-original.svg`,
  css3: `${DEVICON}/css3/css3-original.svg`,
  javascript: `${DEVICON}/javascript/javascript-original.svg`,
  'react.js': `${DEVICON}/react/react-original.svg`,
  react: `${DEVICON}/react/react-original.svg`,
  'tailwind css': `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  'bootstrap 5': `${DEVICON}/bootstrap/bootstrap-original.svg`,
  bootstrap: `${DEVICON}/bootstrap/bootstrap-original.svg`,
  vite: `${DEVICON}/vitejs/vitejs-original.svg`,
  'three.js': `${DEVICON}/threejs/threejs-original.svg`,
  php: `${DEVICON}/php/php-original.svg`,
  mysql: `${DEVICON}/mysql/mysql-original.svg`,
  flutter: `${DEVICON}/flutter/flutter-original.svg`,
  dart: `${DEVICON}/dart/dart-original.svg`,
  firebase: `${DEVICON}/firebase/firebase-original.svg`,
  supabase: `${DEVICON}/supabase/supabase-original.svg`,
  'postgresql (plpgsql)': `${DEVICON}/postgresql/postgresql-original.svg`,
  plpgsql: `${DEVICON}/postgresql/postgresql-original.svg`,
  wordpress: `${DEVICON}/wordpress/wordpress-plain.svg`,
  'git/github': `${DEVICON}/git/git-original.svg`,
  git: `${DEVICON}/git/git-original.svg`,
  figma: `${DEVICON}/figma/figma-original.svg`,
  vercel: `${DEVICON}/vercel/vercel-original.svg`,
};

export function TechBadge({ name, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const key = name.toLowerCase().trim();
  const iconUrl = TECH_ICON_URLS[key];
  const needsDarkInvert = key === 'three.js' || key === 'vercel';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-[var(--text)] ${className}`}
    >
      {iconUrl && !imgFailed ? (
        <img
          src={iconUrl}
          alt=""
          aria-hidden="true"
          width={15}
          height={15}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`h-[15px] w-[15px] shrink-0 object-contain ${
            needsDarkInvert ? '[html[data-theme=dark]_&]:invert' : ''
          }`}
        />
      ) : key.includes('gemini') ? (
        <Sparkles
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
          aria-hidden="true"
        />
      ) : (
        <Code2
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </span>
  );
}
