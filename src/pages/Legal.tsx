import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PageHead, Placeholder } from '../components/ui';
import { contact, legal } from '../config';

interface Part { id: string; title: string; body: ReactNode }

const Doc = ({ title, lead, parts }: { title: string; lead: string; parts: Part[] }) => (
  <>
    <PageHead title={title} lead={lead} />
    <section className="wrap section section--tight doc">
      <nav className="doc__toc" aria-label="Содержание">
        <ul>{parts.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.title}</a></li>)}</ul>
      </nav>
      <div className="doc__body">
        <p className="notice">Это черновик. Он описывает, как сайт работает сейчас, и не является юридической консультацией. Документ вступит в силу после проверки и указания даты.</p>
        <dl className="doc__meta">
          <div><dt>Дата вступления в силу</dt><dd>{legal.effectiveDate ?? <Placeholder>Дата не указана</Placeholder>}</dd></div>
          <div><dt>Ответственный за сайт</dt><dd>{legal.operator ?? <Placeholder>Имя или название не указано</Placeholder>}</dd></div>
        </dl>
        {parts.map((p) => <section key={p.id} id={p.id}><h2>{p.title}</h2>{p.body}</section>)}
      </div>
    </section>
  </>
);

const reach = (
  <p>{contact.email ? <>Напишите на <a href={`mailto:${contact.email}`}>{contact.email}</a>.</> : <>Способы связи перечислены на странице <Link to="/contact/">«Контакты»</Link>.</>}</p>
);

const formText = contact.formEndpoint
  ? <p>Когда вы отправляете форму, имя, адрес почты, тема и текст сообщения передаются сервису приёма форм, а от него студии. <Placeholder>Укажите название сервиса и срок хранения сообщений</Placeholder></p>
  : contact.email
    ? <p>Форма открывает письмо в вашей почтовой программе. Сам сайт введённые данные никуда не передаёт и не сохраняет. Студия получит только то письмо, которое вы отправите сами.</p>
    : <p>Сейчас отправка формы отключена, поэтому введённые в неё данные никуда не передаются и не сохраняются.</p>;

export const Privacy = () => (
  <Doc
    title="Политика конфиденциальности"
    lead="Какие данные обрабатывает этот сайт и что изменится с выпуском продуктов."
    parts={[
      { id: 'site', title: 'Что собирает сайт', body: <p>На сайте нет счётчиков посещений, рекламы и регистрации. Он не создаёт файлы cookie. Шрифты и изображения загружаются с того же адреса, что и сам сайт.</p> },
      { id: 'form', title: 'Форма обратной связи', body: formText },
      { id: 'hosting', title: 'Хостинг', body: <p>Сайт рассчитан на размещение в GitHub Pages. GitHub может записывать технические сведения о посещениях, включая IP-адрес, по собственным правилам. Они описаны в <a href="https://docs.github.com/ru/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">заявлении о конфиденциальности GitHub</a>.</p> },
      { id: 'assist', title: 'FACEIT ASSIST', body: <><p>Расширение ещё не выпущено и данных не собирает.</p><p><Placeholder>До выпуска: какие данные читает расширение, зачем, где они хранятся</Placeholder></p></> },
      { id: 'boost', title: 'VOIDWORKS BOOST', body: <><p>Программа ещё не выпущена и данных не собирает.</p><p><Placeholder>До выпуска: какие данные нужны программе и как обрабатывается оплата Pro</Placeholder></p></> },
      { id: 'rights', title: 'Вопросы о данных', body: reach },
      { id: 'changes', title: 'Изменения', body: <p>Если сайт или продукты начнут обрабатывать данные иначе, мы обновим эту страницу и дату вверху.</p> },
    ]}
  />
);

export const Terms = () => (
  <Doc
    title="Условия использования"
    lead="Правила пользования сайтом и основа будущих условий для продуктов."
    parts={[
      { id: 'about', title: 'О чём этот документ', body: <p>Он относится к сайту VOIDWORKS. Для расширения, программы и игр появятся отдельные условия, когда продукты будут выпущены.</p> },
      { id: 'info', title: 'Сведения о продуктах', body: <p>Описания продуктов в разработке рассказывают о планах. Функции, цены и сроки могут измениться до выпуска. Страницы таких продуктов отмечены статусом «В разработке».</p> },
      { id: 'boost', title: 'VOIDWORKS BOOST', body: <><p>Мы не гарантируем прирост частоты кадров или другой конкретный результат.</p><p><Placeholder>До начала продаж: порядок оплаты, получения и возврата Pro</Placeholder></p></> },
      { id: 'materials', title: 'Материалы сайта', body: <><p>Логотип VOIDWORKS, тексты и изображения размещены здесь, чтобы рассказать о студии и её проектах.</p><p><Placeholder>Условия использования логотипа и материалов</Placeholder></p></> },
      { id: 'marks', title: 'Чужие товарные знаки', body: <p>FACEIT, Windows и другие названия принадлежат своим правообладателям и упоминаются только для описания совместимости.</p> },
      { id: 'law', title: 'Ответственность и споры', body: <p><Placeholder>Применимое право, ответственность и порядок решения споров: заполнить с юристом</Placeholder></p> },
      { id: 'contact', title: 'Связь', body: reach },
    ]}
  />
);
