import { useState } from 'react';
import {
  Code2,
  Database,
  Globe,
  Layers,
  MonitorSmartphone,
  Palette,
  Smartphone,
  Webhook,
} from 'lucide-react';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_ICON_URLS = {
  react: `${DEVICON_BASE}/react/react-original.svg`,
  'tailwind css': `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  'javascript (es6+)': `${DEVICON_BASE}/javascript/javascript-original.svg`,
  javascript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'html5 & css3': `${DEVICON_BASE}/html5/html5-original.svg`,
  html5: `${DEVICON_BASE}/html5/html5-original.svg`,
  css3: `${DEVICON_BASE}/css3/css3-original.svg`,
  bootstrap: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg`,
  php: `${DEVICON_BASE}/php/php-original.svg`,
  mysql: `${DEVICON_BASE}/mysql/mysql-original.svg`,
  'node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  sqlite: `${DEVICON_BASE}/sqlite/sqlite-original.svg`,
  'java (certiport)': `${DEVICON_BASE}/java/java-original.svg`,
  java: `${DEVICON_BASE}/java/java-original.svg`,
  'android xml': `${DEVICON_BASE}/android/android-original.svg`,
  xml: `${DEVICON_BASE}/android/android-original.svg`,
  figma: `${DEVICON_BASE}/figma/figma-original.svg`,
  'git & github': `${DEVICON_BASE}/git/git-original.svg`,
  vite: `${DEVICON_BASE}/vitejs/vitejs-original.svg`,
  'vs code': `${DEVICON_BASE}/vscode/vscode-original.svg`,
  canva: `${DEVICON_BASE}/canva/canva-original.svg`,
  'firebase / rest': `${DEVICON_BASE}/firebase/firebase-original.svg`,
};

const LUCIDE_FALLBACKS = {
  'responsive ui': MonitorSmartphone,
  'rest apis': Webhook,
  'rest api': Webhook,
  'crud architecture': Database,
  'mobile-first ux': Smartphone,
  'pwa patterns': Globe,
  'brand system': Palette,
  'ui design': Palette,
  'ui/ux': Layers,
};

export function TechBadge({ name, certified = false, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const key = name.toLowerCase().trim();
  const iconUrl = TECH_ICON_URLS[key];
  const FallbackIcon = LUCIDE_FALLBACKS[key] || Code2;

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
          className="h-[15px] w-[15px] shrink-0 object-contain"
        />
      ) : (
        <FallbackIcon
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
          aria-hidden="true"
        />
      )}

      <span>{name}</span>

      {certified && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]"
          title="Certified"
          aria-label="Certified"
        />
      )}
    </span>
  );
}
