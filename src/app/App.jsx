import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from 'react';
import { Header, Footer } from '../shared/layout/Layout';
import { Card } from '../shared/ui/Card';
import { Skeleton } from '../shared/ui/Skeleton';
import { Hero } from '../features/search/Hero';
import { PopularBakers } from '../features/bakers/PopularBakers';
import { bakers, popularBakers } from '../features/bakers/bakers';
import { HowItWorks } from '../features/steps/HowItWorks';
import './App.css';

const BakerDirectory = lazy(() => import('../features/bakers/BakerDirectory'));
const BakerProfile = lazy(() => import('../features/bakers/BakerProfile'));
const OrderPage = lazy(() => import('../features/order/OrderPage'));
const Gallery = lazy(() => import('../features/gallery/Gallery'));

function subscribeToHash(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

const mobileScreen = window.matchMedia('(width < 48rem)');

function subscribeToScreen(callback) {
  mobileScreen.addEventListener('change', callback);
  return () => mobileScreen.removeEventListener('change', callback);
}

function PageSkeleton() {
  return (
    <section className="subpage" role="status" aria-label="Завантаження сторінки">
      <Skeleton className="page-skeleton__title" />
      <div className="bakers__grid">
        {popularBakers.map(({ id }) => (
          <Card className="baker" key={id}>
            <Skeleton className="baker__photo" />
            <Skeleton className="page-skeleton__line" />
          </Card>
        ))}
      </div>
    </section>
  );
}

function PageContent({ path, query, showSteps, mobile }) {
  if (path === '/bakers') return <BakerDirectory query={query} mobile={mobile} />;
  if (path === '/gallery') return <Gallery />;

  if (path === '/') {
    return (
      <>
        <Hero />
        <PopularBakers />
        <HowItWorks showOnMobile={showSteps} />
      </>
    );
  }

  const match = /^\/bakers\/([^/]+)(\/order)?$/.exec(path);
  const baker = match && bakers.find(({ id }) => id === match[1]);
  if (baker) {
    const date = query.get('date');
    const selectedDate = baker.dates.includes(date) ? date : '';
    if (match[2] && baker.dates.length) {
      return <OrderPage mobile={mobile} key={baker.id + selectedDate} baker={baker} selectedDate={selectedDate} query={query} />;
    }
    return <BakerProfile key={baker.id} baker={baker} selectedDate={selectedDate} query={query} />;
  }

  return (
    <section className="subpage subpage__empty">
      <h1>Сторінку не знайдено</h1>
      <a href="#/">На головну</a>
    </section>
  );
}

export function App() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash);
  const mobile = useSyncExternalStore(subscribeToScreen, () => mobileScreen.matches);
  const [path, search] = hash.startsWith('#/') ? hash.slice(1).split('?', 2) : ['/'];
  const main = useRef(null);
  const previousPath = useRef(path);

  useEffect(() => {
    if (hash === '#steps') {
      document.getElementById('steps')?.scrollIntoView();
    } else if (previousPath.current !== path) {
      window.scrollTo(0, 0);
      main.current.focus({ preventScroll: true });
    }
    previousPath.current = path;
  }, [hash, path]);

  return (
    <div className="app">
      <Header route={path} mobile={mobile} />
      <main className="page" ref={main} tabIndex={-1}>
        <Suspense fallback={<PageSkeleton />}>
          <PageContent
            path={path}
            query={new URLSearchParams(search)}
            showSteps={hash === '#steps'}
            mobile={mobile}
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
