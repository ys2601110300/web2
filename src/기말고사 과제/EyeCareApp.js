import React, { useState } from 'react';
import CareTimerNotice from './components/CareTimerNotice';
import SiteHeader from './components/SiteHeader';
import IntroductionPage from './pages/IntroductionPage';
import SupplementsPage from './pages/SupplementsPage';
import CareTipsPage from './pages/CareTipsPage';
import useBlinkMeasurement from './useBlinkMeasurement';
import useCareTimer from './useCareTimer';
import './EyeCareApp.css';

function updateSelection(items, item, checked) {
  const nextItems = items.filter((value) => value !== item);
  if (checked) {
    nextItems.push(item);
  }
  return nextItems;
}

function App() {
  const [page, setPage] = useState('intro');
  const [completedTips, setCompletedTips] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const blink = useBlinkMeasurement();
  const timer = useCareTimer();

  function changeTip(tip, checked) {
    setCompletedTips((items) => updateSelection(items, tip, checked));
  }

  function changeFavorite(id, checked) {
    setFavoriteIds((items) => updateSelection(items, id, checked));
  }

  function startNextScreen() {
    timer.startNextScreen();
    setPage('care');
  }

  let content = <IntroductionPage blink={blink} />;

  if (page === 'supplements') {
    content = (
      <SupplementsPage
        favoriteIds={favoriteIds}
        favoritesOnly={favoritesOnly}
        onFavoriteChange={changeFavorite}
        onFavoritesOnlyChange={setFavoritesOnly}
      />
    );
  } else if (page === 'care') {
    content = <CareTipsPage timer={timer} completedTips={completedTips} onTipChange={changeTip} />;
  }

  return (
    <div className="site-shell">
      <SiteHeader currentPage={page} onPageChange={setPage} />
      <main className="site-main">
        <div role="status" aria-live="polite">
          {timer.phase === 'rest' && page !== 'care' && (
            <p className="rest-notice">20초 휴식 시간이에요. 약 6m 떨어진 곳을 바라보세요.</p>
          )}
        </div>
        {content}
      </main>
      <CareTimerNotice
        mode={timer.mode}
        notice={timer.notice}
        leftMs={timer.leftMs}
        onDismiss={timer.dismissNotice}
        onStartNext={startNextScreen}
      />
    </div>
  );
}

export default App;
