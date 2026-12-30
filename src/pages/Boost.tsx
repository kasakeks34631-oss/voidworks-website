import { BoostArt } from '../components/Schemes';
import { ActionButton, Frame, Heading, PageHead, Placeholder, StatusTag } from '../components/ui';
import { boost } from '../config';

export const Boost = () => (
  <>
    <PageHead
      title={boost.name}
      lead="Программа для оптимизации Windows и подготовки компьютера к играм."
      aside={<BoostArt />}
    >
      <StatusTag status={boost.status} />
      <ActionButton url={boost.downloadUrl} pending="Загрузка откроется, когда программа будет готова.">Скачать для Windows</ActionButton>
    </PageHead>

    <section className="wrap section">
      <Heading lead="Две задачи, ради которых мы делаем программу. Точный список функций опубликуем перед выпуском.">Что планируем</Heading>
      <div className="pair">
        <Frame className="card"><h3>Оптимизация Windows</h3><p>Собрать настройки системы, которые важны для игр, в одном понятном месте, чтобы не искать их по всей Windows.</p></Frame>
        <Frame className="card"><h3>Подготовка к игре</h3><p>Привести компьютер в порядок перед запуском игры, чтобы лишнее не отвлекало ни вас, ни систему.</p></Frame>
      </div>
    </section>

    <section className="wrap section">
      <Heading lead="Это планируемые условия. Окончательными они станут в день выпуска.">Free и Pro</Heading>
      <div className="plans">
        <Frame className="plan">
          <h3>Free</h3>
          <p className="plan__price">0 ₽</p>
          <p>Базовая версия, чтобы попробовать программу на своём компьютере.</p>
          <Placeholder>Список функций Free появится до выпуска</Placeholder>
          <ActionButton url={boost.downloadUrl} pending="Пока недоступно">Скачать Free</ActionButton>
        </Frame>
        <Frame className="plan plan--pro">
          <h3>Pro</h3>
          <p className="plan__price">{boost.proPrice} <small>разовая покупка</small></p>
          <p>Расширенная версия. Один платёж, без подписки.</p>
          <Placeholder>Список функций Pro появится до выпуска</Placeholder>
          <ActionButton url={boost.buyUrl} pending="Продажи не открыты">Купить Pro</ActionButton>
        </Frame>
      </div>
    </section>

    <section className="wrap section">
      <Frame className="statement">
        <h2>Мы не гарантируем прирост FPS</h2>
        <p>Частота кадров зависит от видеокарты, процессора, самой игры и её настроек. На одном компьютере разница может быть заметна, на другом её не будет. Поэтому цифр «до» и «после» здесь нет.</p>
      </Frame>
    </section>
  </>
);
