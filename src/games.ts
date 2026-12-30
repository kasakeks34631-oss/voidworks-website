import type { Status } from './config';

export interface Game {
  id: string;
  title: string;
  subtitle: string;
  status: Status;
  summary: string;
  about: string[];
  facts: [string, string][];
  parts: { title: string; text: string }[];
  shots: { src: string; alt: string; caption: string }[];
  /** Ссылка на страницу загрузки, когда игра выйдет */
  url: string | null;
}

/** Пока список пуст, на странице игр видно место для первого проекта. Чтобы добавить игру, впишите сюда объект. */
export const games: Game[] = [];
