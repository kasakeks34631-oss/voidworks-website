import { Button, PageHead } from '../components/ui';

export const NotFound = () => (
  <PageHead title="Здесь пусто" lead="Такой страницы нет: возможно, ссылка устарела или в адресе опечатка.">
    <Button to="/">Вернуться на главную</Button>
  </PageHead>
);
