import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { contact, studio } from '../config';
import { metaFor } from '../seo';
import { Email } from './Email';
import { Logo, Placeholder } from './ui';

const nav = [
  ['/faceit-assist/', 'FACEIT ASSIST'],
  ['/boost/', 'VOIDWORKS BOOST'],
  ['/games/', 'Игры'],
  ['/about/', 'О студии'],
  ['/contact/', 'Контакты'],
] as const;

/** Появление блоков при прокрутке. Без JavaScript всё видно сразу. */
function useReveal(pathname: string) {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.reveal = 'in';
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

/** Подсветка кромки панели под курсором: один обработчик на весь сайт. */
function useEdgeLight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.frame');
      if (!el) return;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - b.left}px`);
      el.style.setProperty('--my', `${e.clientY - b.top}px`);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);
}

const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = matchMedia('(min-width: 1000px)');
    const close = () => setOpen(false);
    addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => {
      removeEventListener('keydown', key);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className={`header${open ? ' header--open' : ''}`}>
      <div className="wrap header__row">
        <Link to="/" className="header__logo" aria-label="VOIDWORKS, на главную" onClick={() => setOpen(false)}>
          <Logo sizes="190px" />
        </Link>
        <button ref={toggle} className="burger" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? 'Закрыть меню' : 'Открыть меню'}</span>
          <i /><i />
        </button>
        <nav id="nav" className="nav" aria-label="Основная навигация">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

const socials = [
  ['Telegram', contact.telegram],
  ['Discord', contact.discord],
  ['GitHub', contact.github],
] as const;

export const Socials = ({ email = true }: { email?: boolean }) => (
  <ul className="links">
    {email && <li>{contact.email ? <Email /> : <Placeholder>Почта: адрес не указан</Placeholder>}</li>}
    {socials.map(([name, url]) => (
      <li key={name}>{url ? <a href={url} rel="noopener">{name}</a> : <Placeholder>{name}: ссылка не указана</Placeholder>}</li>
    ))}
  </ul>
);

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer__grid">
      <div className="footer__brand">
        <Link to="/" aria-label="VOIDWORKS, на главную"><Logo sizes="260px" /></Link>
        <p className="footer__slogan" lang="en">{studio.slogan.join(' ')}</p>
        <p className="small" lang="en">{studio.positioning}</p>
      </div>
      <nav aria-label="Разделы">
        <h2>Разделы</h2>
        <ul className="links">
          {nav.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
        </ul>
      </nav>
      <div>
        <h2>Связь</h2>
        <Socials />
      </div>
      <nav aria-label="Документы">
        <h2>Документы</h2>
        <ul className="links">
          <li><Link to="/privacy/">Конфиденциальность</Link></li>
          <li><Link to="/terms/">Условия использования</Link></li>
        </ul>
      </nav>
    </div>
    <div className="wrap footer__note">
      <p>FACEIT и Windows — товарные знаки их правообладателей. FACEIT ASSIST и VOIDWORKS BOOST — самостоятельные продукты VOIDWORKS.</p>
    </div>
  </footer>
);

export const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(pathname);
  const [moved, setMoved] = useState(false);

  useReveal(pathname);
  useEdgeLight();

  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    if (first.current === pathname && !moved) return;
    setMoved(true);
    scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">К содержанию</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} key={pathname} className={moved ? 'page page--enter' : 'page'}>
        {children}
      </main>
      <Footer />
    </>
  );
};
