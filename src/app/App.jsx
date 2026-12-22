import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from 'react';
import { Header } from '../shared/layout/Header';
import { Footer } from '../shared/layout/Footer';
import { Card } from '../shared/ui/Card';
import { Skeleton } from '../shared/ui/Skeleton';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { SignInDialog } from '../features/account/SignInDialog';
import { Hero } from '../features/search/Hero';
import { PopularBakers } from '../features/bakers/PopularBakers';
import { bakers, popularBakers } from '../features/bakers/bakers';
import { HowItWorks } from '../features/steps/HowItWorks';
import './App.css';

const BakerDirectory = lazy(() => import('../features/bakers/BakerDirectory').then(({ BakerDirectory }) => ({ default: BakerDirectory })));
const BakerProfile = lazy(() => import('../features/bakers/BakerProfile').then(({ BakerProfile }) => ({ default: BakerProfile })));
const OrderPage = lazy(() => import('../features/order/OrderPage').then(({ OrderPage }) => ({ default: OrderPage })));
const Gallery = lazy(() => import('../features/gallery/Gallery').then(({ Gallery }) => ({ default: Gallery })));

function subscribeToHash(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHash() {
  return window.location.hash;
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

function PageContent({ path, query, showSteps }) {
  if (path === '/bakers') return <BakerDirectory query={query} />;
  if (path === '/gallery') return <Gallery />;

  const bakerRoute = /^\/bakers\/([^/]+)(\/order)?$/.exec(path);
  if (bakerRoute) {
    const baker = bakers.find(({ id }) => id === bakerRoute[1]);
    if (baker) {
      const date = query.get('date');
      const selectedDate = baker.dates.includes(date) ? date : '';
      if (bakerRoute[2] && baker.dates.length) {
        return <OrderPage key={baker.id + selectedDate} baker={baker} selectedDate={selectedDate} query={query} />;
      }
      return <BakerProfile key={baker.id} baker={baker} selectedDate={selectedDate} query={query} />;
    }
  }

  if (path === '/') {
    return (
      <>
        <Hero />
        <PopularBakers />
        <HowItWorks showOnMobile={showSteps} />
      </>
    );
  }

  return (
    <section className="subpage subpage__empty">
      <h1>Сторінку не знайдено</h1>
      <a href="#/">На головну</a>
    </section>
  );
}

export function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash);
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
      <Header
        route={path}
        actions={<ThemeToggle />}
        account={<SignInDialog />}
        compactOnMobile={path === '/bakers' || path.endsWith('/order')}
      />
      <main className="page" ref={main} tabIndex={-1}>
        <Suspense fallback={<PageSkeleton />}>
          <PageContent path={path} query={new URLSearchParams(search)} showSteps={hash === '#steps'} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
