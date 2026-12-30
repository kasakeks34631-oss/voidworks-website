import { AssistExplorer } from '../components/Schemes';
import { ActionButton, Heading, PageHead, StatusTag } from '../components/ui';
import { assist } from '../config';

export const Assist = () => (
  <>
    <PageHead title={assist.name} lead="Бесплатное расширение для браузера, которое поможет разобраться в своей игре на FACEIT.">
      <StatusTag status={assist.status} />
      <ActionButton url={assist.installUrl} pending="Кнопка заработает, когда расширение будет опубликовано.">Установить расширение</ActionButton>
    </PageHead>

    <section className="wrap section">
      <Heading lead="Четыре направления, вокруг которых строится расширение. Все они в разработке, к выпуску набор может измениться.">Что планируем</Heading>
      <AssistExplorer />
    </section>

    <section className="wrap section">
      <Heading>Коротко о главном</Heading>
      <dl className="qa">
        <div data-reveal=""><dt>Сколько стоит?</dt><dd>Нисколько. FACEIT ASSIST задуман как бесплатный продукт.</dd></div>
        <div data-reveal=""><dt>Когда выйдет?</dt><dd>Дату назовём, когда будем в ней уверены. Ссылка на установку появится на этой странице.</dd></div>
        <div data-reveal=""><dt>Какие браузеры?</dt><dd>Список поддерживаемых браузеров опубликуем вместе с расширением.</dd></div>
        <div data-reveal=""><dt>Какие данные понадобятся?</dt><dd>Перед выпуском подробно опишем это в политике конфиденциальности: что читает расширение, зачем и где это хранится.</dd></div>
      </dl>
    </section>
  </>
);
