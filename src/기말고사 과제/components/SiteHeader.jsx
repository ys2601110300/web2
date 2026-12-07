import React, { useEffect, useState } from 'react';

const menu = [
  { id: 'intro', name: '소개·깜빡임' },
  { id: 'supplements', name: '영양제' },
  { id: 'care', name: '일상 관리 팁' },
];

function SiteHeader({ currentPage, onPageChange }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div>
          <p className="site-title">안구 건조증 케어</p>
          <p className="site-clock">{now.toLocaleDateString('ko-KR')} {now.toLocaleTimeString('ko-KR')}</p>
        </div>
        <nav className="site-menu" aria-label="주 메뉴">
          {menu.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={currentPage === item.id ? 'page' : undefined}
              onClick={() => onPageChange(item.id)}
            >
              {item.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
