import { useState } from 'react';
import { ActionButton, Frame, Heading, PageHead, StatusTag } from '../components/ui';
import { games, type Game } from '../games';

const Gallery = ({ game }: { game: Game }) => {
  const [i, setI] = useState(0);
  const shot = game.shots[i]!;
  return (
    <div className="gallery" data-reveal="">
      <figure>
        <div className="shot"><img key={shot.src} src={shot.src} alt={shot.alt} width={1440} height={810} /></div>
        <figcaption aria-live="polite">{shot.caption}</figcaption>
      </figure>
      <div className="gallery__thumbs">
        {game.shots.map((s, n) => (
          <button key={s.src} type="button" className="shot" aria-pressed={n === i} aria-label={s.caption} onClick={() => setI(n)}>
            <img src={s.src} alt="" width={1440} height={810} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
};

const GameCard = ({ game }: { game: Game }) => (
  <article className="game" id={game.id}>
    <Gallery game={game} />
    <div className="game__body">
      <div className="game__text" data-reveal="">
        <h2>{game.title}<span>{game.subtitle}</span></h2>
        <StatusTag status={game.status} />
        {game.about.map((p) => <p key={p}>{p}</p>)}
        <ActionButton url={game.url} pending="Игра ещё не опубликована.">Скачать игру</ActionButton>
      </div>
      <Frame className="facts">
        <dl>{game.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Frame>
    </div>
    <div className="parts">
      {game.parts.map((p) => <div key={p.title} data-reveal=""><h3>{p.title}</h3><p>{p.text}</p></div>)}
    </div>
  </article>
);

export const Games = () => (
  <>
    <PageHead title="Игры" lead="Собственные проекты студии VOIDWORKS." />
    {games.length > 0 && (
      <section className="wrap section section--tight">
        {games.map((g) => <GameCard key={g.id} game={g} />)}
      </section>
    )}
    <section className={games.length ? 'wrap section' : 'wrap section section--tight'}>
      {games.length > 0 && <Heading>Дальше</Heading>}
      <Frame className="slot">
        <StatusTag status="unannounced" />
        <h2>Место для {games.length ? 'следующей' : 'первой'} игры</h2>
        <p>Название, жанр и кадры появятся здесь, когда будет что показать.</p>
      </Frame>
    </section>
  </>
);
