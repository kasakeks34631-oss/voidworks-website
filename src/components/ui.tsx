import type { ReactNode } from 'react';
import { Link } from 'react-router';
import logo420 from '../assets/logo-420.webp';
import logo900 from '../assets/logo-900.webp';
import logo1600 from '../assets/logo-1600.webp';
import { statusLabel, type Status } from '../config';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/** Оригинальный логотип: только уменьшенные копии, цвета и пропорции не меняются. */
export const Logo = ({ sizes, priority, className }: { sizes: string; priority?: boolean; className?: string }) => (
  <img
    className={cx('logo', className)}
    src={logo900}
    srcSet={`${logo420} 420w, ${logo900} 900w, ${logo1600} 1600w`}
    sizes={sizes}
    width={2034}
    height={492}
    alt="VOIDWORKS Game Studio"
    fetchPriority={priority ? 'high' : 'auto'}
  />
);

/** Панель со срезанными углами, как рамка логотипа. Кромка подсвечивается под курсором. */
export const Frame = ({ children, className, reveal = true }: { children: ReactNode; className?: string; reveal?: boolean }) => (
  <div className={cx('frame', className)} data-reveal={reveal ? '' : undefined}>
    {children}
  </div>
);

/** Неоновая дорожка с узлом на конце. */
export const Trace = () => (
  <span className="trace" aria-hidden="true">
    <i />
    <svg viewBox="0 0 44 18" width="44" height="18">
      <path d="M0 1.5h14l14 14h16" />
    </svg>
    <i />
    <b />
  </span>
);

export const Heading = ({ children, lead, id }: { children: ReactNode; lead?: ReactNode; id?: string }) => (
  <header className="heading" data-reveal="">
    <div className="heading__row">
      <h2 id={id}>{children}</h2>
      <Trace />
    </div>
    {lead && <p className="lead">{lead}</p>}
  </header>
);

export const StatusTag = ({ status }: { status: Status }) => <span className={`status status--${status}`}>{statusLabel[status]}</span>;

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string | null;
  kind?: 'primary' | 'ghost';
}

export const Button = ({ children, to, href, kind = 'primary' }: ButtonProps) => {
  const cls = `btn btn--${kind}`;
  if (to) return <Link className={cls} to={to}><span>{children}</span></Link>;
  return <a className={cls} href={href ?? undefined}><span>{children}</span></a>;
};

/** Кнопка продукта: пока ссылки нет в config.ts, она неактивна и объясняет почему. */
export const ActionButton = ({ url, children, pending }: { url: string | null; children: ReactNode; pending: string }) =>
  url ? (
    <Button href={url}>{children}</Button>
  ) : (
    <div className="pending">
      <button className="btn btn--off" type="button" disabled><span>{children}</span></button>
      <p>{pending}</p>
    </div>
  );

/** Место для данных, которых пока нет. */
export const Placeholder = ({ children }: { children: ReactNode }) => <span className="placeholder">{children}</span>;

export const PageHead = ({ title, lead, children, aside }: { title: ReactNode; lead: ReactNode; children?: ReactNode; aside?: ReactNode }) => (
  <section className={cx('pagehead', !!aside && 'pagehead--split')}>
    <div className="wrap">
      <div className="pagehead__text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {aside && <div className="pagehead__aside">{aside}</div>}
    </div>
  </section>
);
