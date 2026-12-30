import { useEffect, useRef, useState } from 'react';
import { contact } from '../config';

const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Запасной путь: старые браузеры и страницы без https
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    const focused = document.activeElement as HTMLElement | null;
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    focused?.focus();
    return ok;
  }
};

/** Почта студии: ссылка mailto и кнопка копирования. Адрес берётся из config.ts. */
export const Email = ({ large }: { large?: boolean }) => {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const { email } = contact;
  if (!email) return null;

  const click = async () => {
    setState((await copy(email)) ? 'ok' : 'fail');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2500);
  };

  return (
    <div className={large ? 'email email--large' : 'email'}>
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" className={`copy copy--${state}`} onClick={click}>
        <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
          {state === 'ok' ? <path d="m3 9.5 4 4 8-9" /> : <path d="M6 6V2h10v10h-4M2 6h10v10H2z" />}
        </svg>
        <span aria-live="polite">{state === 'ok' ? 'Скопировано' : state === 'fail' ? 'Не удалось' : 'Copy Email'}</span>
      </button>
    </div>
  );
};
