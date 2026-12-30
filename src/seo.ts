export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

/** Страницы сайта. По этому списку собираются HTML-файлы и sitemap.xml. */
export const pages: PageMeta[] = [
  { path: '/', title: 'VOIDWORKS: игры и программы для игроков', description: 'VOIDWORKS — игровая и программная студия. Делаем игры, расширение FACEIT ASSIST и программу VOIDWORKS BOOST для Windows.' },
  { path: '/faceit-assist/', title: 'FACEIT ASSIST: расширение для аналитики FACEIT | VOIDWORKS', description: 'FACEIT ASSIST — бесплатное браузерное расширение для аналитики FACEIT: игроки, матчи, история результатов и рекомендации. В разработке.' },
  { path: '/boost/', title: 'VOIDWORKS BOOST: подготовка Windows к играм | VOIDWORKS', description: 'VOIDWORKS BOOST — программа для оптимизации Windows и подготовки компьютера к играм. Версии Free и Pro. В разработке.' },
  { path: '/games/', title: 'Игры студии VOIDWORKS', description: 'Игровые проекты студии VOIDWORKS. Первая игра появится здесь после анонса.' },
  { path: '/about/', title: 'О студии VOIDWORKS', description: 'VOIDWORKS — независимая игровая и технологическая студия из двух разработчиков, основанная 25 декабря 2025 года. Миссия, направления и команда.' },
  { path: '/contact/', title: 'Контакты VOIDWORKS', description: 'Как связаться со студией VOIDWORKS: почта VOIDWORKSAPP@gmail.com и форма обратной связи.' },
  { path: '/privacy/', title: 'Политика конфиденциальности | VOIDWORKS', description: 'Какие данные обрабатывает сайт VOIDWORKS.' },
  { path: '/terms/', title: 'Условия использования | VOIDWORKS', description: 'Условия использования сайта и продуктов VOIDWORKS.' },
];

export const notFound: PageMeta = { path: '/404', title: 'Страница не найдена | VOIDWORKS', description: 'Такой страницы на сайте VOIDWORKS нет.' };

const trim = (p: string) => p.replace(/\/+$/, '') || '/';

export const metaFor = (pathname: string): PageMeta => pages.find((p) => trim(p.path) === trim(pathname)) ?? notFound;
