import { Link } from 'react-router';
import { AssistArt, BoostArt, GameArt } from '../components/Schemes';
import { Button, Frame, Heading, Logo, StatusTag } from '../components/ui';
import { VoidCanvas } from '../components/VoidCanvas';
import { assist, boost, type Status } from '../config';

const dock: { to: string; name: string; text: string; status: Status }[] = [
  { to: '/faceit-assist/', name: assist.name, text: 'Аналитика FACEIT в браузере', status: assist.status },
  { to: '/boost/', name: boost.name, text: 'Подготовка Windows к играм', status: boost.status },
  { to: '/games/', name: 'Игры', text: 'Собственные проекты студии', status: 'unannounced' },
];

export const Home = () => (
  <>
    <section className="hero">
      <VoidCanvas />
      <div className="wrap hero__in">
        <Logo sizes="(max-width: 700px) 92vw, 820px" priority className="hero__logo" />
        <span className="hero__horizon" data-horizon="" aria-hidden="true" />
        <h1>Игры и программы для тех, кто играет</h1>
        <p className="lead">VOIDWORKS создаёт собственные игры и инструменты вокруг них: аналитику матчей и настройку компьютера.</p>
        <nav className="dock" aria-label="Продукты">
          {dock.map((d) => (
            <Link key={d.to} to={d.to} className="frame dock__item">
              <strong>{d.name}</strong>
              <span>{d.text}</span>
              <StatusTag status={d.status} />
            </Link>
          ))}
        </nav>
      </div>
    </section>

    <section className="wrap section">
      <Heading lead="Игра, анализ своих матчей и компьютер, на котором всё это работает. Мы занимаемся всеми тремя.">Что мы разрабатываем</Heading>

      <article className="feature">
        <Frame className="feature__art"><GameArt /></Frame>
        <div className="feature__text" data-reveal="">
          <h3>Игры</h3>
          <p>Собственные игровые проекты — одно из трёх направлений студии.</p>
          <p className="muted">Названия и кадры покажем, когда будем готовы к анонсу.</p>
          <Button to="/games/" kind="ghost">Раздел игр</Button>
        </div>
      </article>

      <article className="feature feature--flip">
        <Frame className="feature__art"><AssistArt /></Frame>
        <div className="feature__text" data-reveal="">
          <h3>Аналитика матчей</h3>
          <p>FACEIT ASSIST — бесплатное расширение для браузера. Задача простая: помочь понять свою игру по данным матчей.</p>
          <p className="muted">Игроки, матчи, история результатов и рекомендации.</p>
          <Button to="/faceit-assist/" kind="ghost">О расширении</Button>
        </div>
      </article>

      <article className="feature">
        <Frame className="feature__art"><BoostArt /></Frame>
        <div className="feature__text" data-reveal="">
          <h3>Настройка компьютера</h3>
          <p>VOIDWORKS BOOST готовит Windows к играм. Будет бесплатная версия и Pro с разовой оплатой.</p>
          <p className="muted">Без обещаний «плюс сто кадров»: результат зависит от компьютера и игры.</p>
          <Button to="/boost/" kind="ghost">О программе</Button>
        </div>
      </article>
    </section>

    <section className="wrap section">
      <Frame className="cta">
        <h2>Есть вопрос или идея?</h2>
        <p className="lead">Расскажите, во что играете и чего не хватает нашим проектам.</p>
        <Button to="/contact/">Написать студии</Button>
      </Frame>
    </section>
  </>
);
