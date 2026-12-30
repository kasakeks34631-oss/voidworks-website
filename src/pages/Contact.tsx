import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Email } from '../components/Email';
import { Socials } from '../components/Layout';
import { Frame, PageHead } from '../components/ui';
import { contact } from '../config';

type State = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

const ready = !!(contact.formEndpoint || contact.email);

export const Contact = () => {
  const [state, setState] = useState<State>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (contact.formEndpoint) {
      setState('sending');
      try {
        const res = await fetch(contact.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setState('sent');
      } catch {
        setState('error');
      }
    } else if (contact.email) {
      const body = `${data.get('message')}\n\n${data.get('name')}, ${data.get('email')}`;
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Сайт: ${data.get('topic')}`)}&body=${encodeURIComponent(body)}`;
      setState('mail');
    }
  };

  return (
    <>
      <PageHead title="Контакты" lead="Вопрос о продукте, ошибка или предложение: напишите, что случилось и о каком проекте речь." />
      <section className="wrap section section--tight contact">
        <Frame className="contact__form">
          <form onSubmit={submit}>
            <label>Имя<input name="name" autoComplete="name" required maxLength={80} /></label>
            <label>Почта для ответа<input name="email" type="email" autoComplete="email" required maxLength={120} /></label>
            <label>Тема
              <select name="topic" defaultValue="Общий вопрос">
                <option>Общий вопрос</option><option>FACEIT ASSIST</option><option>VOIDWORKS BOOST</option><option>Игры</option><option>Сотрудничество</option>
              </select>
            </label>
            <label>Сообщение<textarea name="message" rows={6} required maxLength={4000} /></label>
            {!ready && <p className="notice">Форма пока не принимает сообщения: студия ещё не указала адрес для писем.</p>}
            <button className={`btn btn--${ready ? 'primary' : 'off'}`} type="submit" disabled={!ready || state === 'sending'}>
              <span>{state === 'sending' ? 'Отправляем…' : contact.email && !contact.formEndpoint ? 'Подготовить письмо' : 'Отправить сообщение'}</span>
            </button>
            <p className="form-state" role="status">
              {state === 'sent' && 'Сообщение отправлено. Спасибо!'}
              {state === 'mail' && 'Письмо подготовлено в вашей почтовой программе. Осталось его отправить.'}
              {state === 'error' && 'Не получилось отправить. Проверьте интернет и попробуйте ещё раз.'}
            </p>
            <p className="muted small">Как мы обращаемся с данными, описано в <Link to="/privacy/">политике конфиденциальности</Link>.</p>
          </form>
        </Frame>
        <div className="contact__side" data-reveal="">
          {contact.email && (
            <Frame className="mailbox" reveal={false}>
              <h2>Почта студии</h2>
              <Email large />
            </Frame>
          )}
          <h2>Где ещё нас найти</h2>
          <Socials email={!contact.email} />
        </div>
      </section>
    </>
  );
};
