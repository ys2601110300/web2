import React, { useEffect, useRef } from 'react';

function CareTimerNotice({ mode, notice, leftMs, onDismiss, onStartNext }) {
  const dialogRef = useRef(null);
  const restStarted = notice === 'rest-started';
  const screenFinished = mode === 'demo' ? '시연 시간이 지났어요.' : '20분이 지났어요.';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (notice && !dialog.open) {
      dialog.showModal();
    } else if (!notice && dialog.open) {
      dialog.close();
    }
  }, [notice]);

  function handleCancel(event) {
    event.preventDefault();
    onDismiss();
  }

  return (
    <dialog
      className="timer-notice"
      ref={dialogRef}
      aria-labelledby="timer-notice-title"
      aria-describedby="timer-notice-message"
      onCancel={handleCancel}
    >
      <div aria-live="polite">
        <h2 id="timer-notice-title">{restStarted ? '20초 휴식 시간이에요' : '휴식이 끝났어요'}</h2>
        <p id="timer-notice-message">
          {restStarted ? screenFinished + ' 20초 동안 약 6m 떨어진 곳을 바라보세요.' : '다음 20분을 시작하세요.'}
        </p>
      </div>
      {restStarted && <p className="timer-notice-count">남은 시간 {Math.ceil(leftMs / 1000)}초</p>}
      <div className="timer-actions">
        {notice === 'rest-finished' && (
          <button className="action-button" type="button" onClick={onStartNext}>20분 시작</button>
        )}
        <button className="action-button secondary-button" type="button" onClick={onDismiss}>닫기</button>
      </div>
    </dialog>
  );
}

export default CareTimerNotice;
