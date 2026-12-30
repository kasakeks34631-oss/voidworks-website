import { useId, useState, type ReactNode } from 'react';

/**
 * Условные схемы разделов. Это не снимки интерфейса, поэтому в них нет цифр и имён.
 */
const Players = () => (
  <>
    <g className="s-dim">
      <path d="M200 40 304 100v120L200 280 96 220V100Z" />
      <path d="M200 84 266 122v76l-66 38-66-38v-76Z" />
      <path d="M200 40v240M96 100l208 120M304 100 96 220" />
    </g>
    <path className="s-fill s-draw" pathLength={1} d="M200 62 278 115 252 190 200 262 118 207 140 125Z" />
    <g className="s-dot"><circle cx="200" cy="62" r="5" /><circle cx="278" cy="115" r="5" /><circle cx="252" cy="190" r="5" /><circle cx="200" cy="262" r="5" /><circle cx="118" cy="207" r="5" /><circle cx="140" cy="125" r="5" /></g>
  </>
);
const Matches = () => (
  <>
    <g className="s-dim">{[80, 130, 180, 230].map((y) => <path key={y} d={`M50 ${y}h300`} />)}</g>
    {[[70, 120], [115, 170], [160, 95], [205, 190], [250, 140], [295, 210]].map(([x = 0, h = 0], i) => (
      <path key={x} className={i % 2 ? 's-bar s-bar--b' : 's-bar'} style={{ animationDelay: `${i * 60}ms` }} d={`M${x} 280V${280 - h + 12}l12-12h22V280Z`} />
    ))}
  </>
);
const History = () => (
  <>
    <g className="s-dim">{[60, 110, 160, 210, 260].map((y) => <path key={y} d={`M40 ${y}h320`} />)}</g>
    <path className="s-line s-draw" pathLength={1} d="M40 230h40l34-46h44l36 30h36l44-92h38l28-34h20" />
    <g className="s-dot"><circle cx="80" cy="230" r="5" /><circle cx="158" cy="184" r="5" /><circle cx="230" cy="214" r="5" /><circle cx="312" cy="122" r="5" /><circle cx="360" cy="88" r="7" /></g>
  </>
);
const Advice = () => (
  <>
    <g className="s-dim"><path d="M60 160h60l50-80h80l40 40h50M120 160l50 80h90l30-40h50" /></g>
    <path className="s-line s-draw" pathLength={1} d="M60 160h60l50-80h80l40 40h50" />
    <g className="s-dot"><circle cx="60" cy="160" r="7" /><circle cx="170" cy="80" r="5" /><circle cx="340" cy="120" r="9" /></g>
    <g className="s-off"><circle cx="170" cy="240" r="5" /><circle cx="340" cy="200" r="5" /></g>
  </>
);

const areas: { id: string; title: string; text: string; art: ReactNode }[] = [
  { id: 'players', title: 'Аналитика игроков', text: 'Сильные и слабые стороны игрока в одном профиле, чтобы понимать, с кем вы выходите на карту.', art: <Players /> },
  { id: 'matches', title: 'Статистика матчей', text: 'Показатели отдельного матча в виде, который легко читать и сравнивать.', art: <Matches /> },
  { id: 'history', title: 'История результатов', text: 'Прошлые матчи одной линией: видно, когда игра шла вверх, а когда вниз.', art: <History /> },
  { id: 'advice', title: 'Персональные рекомендации', text: 'Подсказки на основе ваших матчей: на что обратить внимание в первую очередь.', art: <Advice /> },
];

const Art = ({ children, label }: { children: ReactNode; label: string }) => (
  <svg className="scheme" viewBox="0 0 400 320" role="img" aria-label={label}>{children}</svg>
);

/** Четыре направления расширения с переключением. */
export const AssistExplorer = () => {
  const [i, setI] = useState(0);
  const id = useId();
  const area = areas[i]!;
  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + areas.length) % areas.length;
    setI(n);
    (e.currentTarget.children[n] as HTMLElement).focus();
  };
  return (
    <div className="explorer" data-reveal="">
      <div className="explorer__tabs" role="tablist" aria-label="Направления аналитики" aria-orientation="vertical" onKeyDown={key}>
        {areas.map((a, n) => (
          <button key={a.id} id={`${id}-${a.id}`} type="button" role="tab" aria-selected={n === i} aria-controls={`${id}-panel`} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>
            <strong>{a.title}</strong>
            <span>{a.text}</span>
          </button>
        ))}
      </div>
      <div className="frame explorer__panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${area.id}`}>
        <Art key={area.id} label={`Условная схема: ${area.title.toLowerCase()}`}>{area.art}</Art>
        <p className="note">Условная схема. Интерфейс расширения ещё в разработке.</p>
      </div>
    </div>
  );
};

export const AssistArt = () => <Art label="Условная схема аналитики: линия результатов"><History /></Art>;

/** Условный геймпад со срезанными углами. */
export const GameArt = () => (
  <Art label="Условный рисунок геймпада">
    <g className="s-dim"><path d="M200 20v64M200 84h-60l-20-20H50M200 84h60l20-20h70" /></g>
    <path className="s-fill s-draw" pathLength={1} d="M110 104h180l36 36 24 112-28 28h-24l-44-48H146l-44 48H78l-28-28 24-112Z" />
    <path className="s-line" d="M136 144v48M112 168h48" />
    <g className="s-dot"><circle cx="264" cy="144" r="7" /><circle cx="264" cy="192" r="7" /><circle cx="240" cy="168" r="7" /><circle cx="288" cy="168" r="7" /><circle cx="200" cy="20" r="5" /><circle cx="50" cy="64" r="5" /><circle cx="350" cy="64" r="5" /></g>
  </Art>
);

/** Два разработчика и один общий проект. */
export const TeamArt = () => (
  <Art label="Схема: два разработчика работают над одним проектом">
    <g className="s-dim"><path d="M200 20v50M200 250v50M60 270h70l20-20M340 270h-70l-20-20" /></g>
    <path className="s-line s-draw" pathLength={1} d="M106 160h40" />
    <path className="s-line s-draw" pathLength={1} d="M294 160h-40" />
    <g className="s-plane"><path d="M34 134 50 118h56v68l-16 16H34ZM294 134l16-16h56v68l-16 16h-56Z" /></g>
    <g className="s-plane s-plane--on"><path d="M146 122 170 98h84v100l-24 24h-84Z" /></g>
    <g className="s-line"><path d="m60 150-10 10 10 10M80 150l10 10-10 10M320 150l-10 10 10 10M340 150l10 10-10 10" /><path d="m184 136 40 24-40 24Z" /></g>
    <g className="s-dot"><circle cx="200" cy="20" r="5" /><circle cx="200" cy="300" r="5" /><circle cx="60" cy="270" r="5" /><circle cx="340" cy="270" r="5" /></g>
  </Art>
);

/** Три слоя: система, программа, игра. */
export const BoostArt = () => (
  <Art label="Схема: VOIDWORKS BOOST работает между Windows и игрой">
    <g className="s-dim"><path d="M200 60v230M96 112v128M304 112v128" /></g>
    <g className="s-plane"><path d="M200 214 316 262 200 310 84 262Z" /></g>
    <g className="s-plane s-plane--on"><path d="M200 122 316 170 200 218 84 170Z" /><path className="s-draw" pathLength={1} d="M130 170h34l16 14h40l16-14h34" /></g>
    <g className="s-plane"><path d="M200 30 316 78 200 126 84 78Z" /></g>
    <g className="s-text"><text x="200" y="83">Игра</text><text x="200" y="162">BOOST</text><text x="200" y="267">Windows</text></g>
  </Art>
);
