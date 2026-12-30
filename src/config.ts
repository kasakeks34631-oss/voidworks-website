/**
 * ВСЕ НАСТРОЙКИ САЙТА.
 * null означает «данных пока нет»: сайт сам покажет заглушку или неактивную кнопку.
 * Впишите значение в кавычках, и заглушка превратится в рабочую ссылку.
 */

export type Status = 'development' | 'released' | 'unannounced';

export const statusLabel: Record<Status, string> = {
  development: 'В разработке',
  released: 'Доступно',
  unannounced: 'Не анонсировано',
};

type Maybe = string | null;

export const contact = {
  /** Официальная почта студии: контакты, подвал, «О студии», форма и документы */
  email: 'VOIDWORKSAPP@gmail.com' as Maybe,
  /** Адрес приёма формы (Formspree, Getform и подобные). Без него форма открывает почтовую программу. */
  formEndpoint: null as Maybe,
  telegram: null as Maybe,
  discord: null as Maybe,
  github: null as Maybe,
};

export const studio = {
  founded: '25 декабря 2025 года',
  positioning: 'INDEPENDENT GAME & SOFTWARE STUDIO',
  /** Фирменный слоган, по строкам */
  slogan: ['BUILT BY GAMERS.', 'MADE FOR GAMERS.'],
};

export const legal = {
  /** Кто отвечает за сайт: имя или название, как это должно быть указано в документах */
  operator: null as Maybe,
  /** Дата вступления документов в силу, например '1 февраля 2027 года' */
  effectiveDate: null as Maybe,
};

export const assist = {
  name: 'FACEIT ASSIST',
  status: 'development' as Status,
  /** Ссылка на страницу расширения в магазине */
  installUrl: null as Maybe,
};

export const boost = {
  name: 'VOIDWORKS BOOST',
  status: 'development' as Status,
  /** Ссылка на установщик */
  downloadUrl: null as Maybe,
  /** Ссылка на оплату Pro */
  buyUrl: null as Maybe,
  proPrice: '99 ₽',
};
