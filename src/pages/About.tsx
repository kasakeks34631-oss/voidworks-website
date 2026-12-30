import { Link } from 'react-router';
import { Email } from '../components/Email';
import { TeamArt } from '../components/Schemes';
import { Button, Frame, Heading, PageHead, StatusTag } from '../components/ui';
import { assist, boost, studio } from '../config';
import { games } from '../games';

const directions = [
  { title: 'Game Development', text: 'Разработка собственных видеоигр.' },
  { title: 'Gaming Software', text: 'Создание программ и инструментов для геймеров.' },
  { title: 'Player Experience', text: 'Улучшение удобства и качества игрового опыта.' },
];

const work = [
  { name: assist.name, kind: 'Браузерное расширение', to: '/faceit-assist/', status: assist.status },
  { name: boost.name, kind: 'Программа для Windows', to: '/boost/', status: boost.status },
  ...games.map((g) => ({ name: g.title, kind: 'Игра для Windows', to: '/games/', status: g.status })),
];

export const About = () => (
  <>
    <PageHead title="О студии" lead={`VOIDWORKS — независимая игровая и технологическая студия, основанная ${studio.founded}.`}>
      <p className="positioning" lang="en">{studio.positioning}</p>
    </PageHead>

    <section className="wrap section section--tight intro">
      <p className="intro__main" data-reveal="">Мы — небольшая команда из двух разработчиков, которых объединяет искренняя любовь к видеоиграм, технологиям и созданию новых проектов.</p>
      <p className="muted" data-reveal="">Мы сами увлекаемся играми и хорошо понимаем, что важно для геймеров. Именно поэтому наша цель — не просто создавать продукты, а делать вещи, которые действительно помогают игровому сообществу, делают игровой опыт комфортнее и открывают новые возможности.</p>
    </section>

    <section className="slogan" aria-label="Слоган студии">
      <p className="wrap" lang="en" data-reveal="">{studio.slogan.map((line) => <span key={line}>{line} </span>)}</p>
    </section>

    <section className="wrap section">
      <Heading>Наша миссия</Heading>
      <div className="mission">
        <p data-reveal="">Мы верим, что качественные игровые продукты не обязательно должны создаваться огромными компаниями. Даже небольшая команда с хорошей идеей, упорством и желанием развиваться способна сделать что-то полезное и интересное.</p>
        <p data-reveal="">Мы хотим помогать другим игрокам, создавать удобные инструменты для гейминга и разрабатывать собственные игры, в которые людям действительно захочется играть.</p>
      </div>
    </section>

    <section className="wrap section section--tight">
      <Heading>Наши направления</Heading>
      <div className="trio">
        {directions.map((d) => (
          <Frame key={d.title} className="card"><h3 lang="en">{d.title}</h3><p>{d.text}</p></Frame>
        ))}
      </div>
    </section>

    <section className="wrap section">
      <div className="feature feature--flip">
        <Frame className="feature__art"><TeamArt /></Frame>
        <div className="feature__text" data-reveal="">
          <h2>Наша команда</h2>
          <p>Сегодня VOIDWORKS — это два разработчика, которые работают над общей целью: создавать интересные игры, полезные технологии и развивать собственную студию.</p>
          <p className="muted">Мы только начинаем свой путь, но у нас большие планы.</p>
        </div>
      </div>
    </section>

    <section className="wrap section">
      <Heading>Чего мы держимся</Heading>
      <div className="principles">
        <div data-reveal=""><h3>Сначала сделать, потом рассказать</h3><p>Если функция ещё в планах, мы так и пишем. Готовым называем только то, что можно запустить.</p></div>
        <div data-reveal=""><h3>Никаких гарантий ради рекламы</h3><p>Мы не обещаем рост рейтинга или кадров в секунду: они зависят не только от наших программ.</p></div>
        <div data-reveal=""><h3>Понятная цена</h3><p>Расширение задумано бесплатным. Pro-версию программы планируем продавать один раз, без подписки.</p></div>
      </div>
    </section>

    <section className="wrap section">
      <Heading>Сейчас в работе</Heading>
      <ul className="work" data-reveal="">
        {work.map((w) => (
          <li key={w.name}><Link to={w.to}><strong>{w.name}</strong><span>{w.kind}</span><StatusTag status={w.status} /></Link></li>
        ))}
      </ul>
    </section>

    <section className="wrap section">
      <Frame className="cta">
        <h2>Хотите задать вопрос?</h2>
        <Email large />
        <Button to="/contact/">Перейти к контактам</Button>
      </Frame>
    </section>
  </>
);
