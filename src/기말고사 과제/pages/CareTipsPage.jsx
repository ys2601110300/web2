import React from 'react';
import videoPoster from '../assets/video.png';
import ruleVideo from '../assets/20-20-20rule.mp4';

const screenGuide = 'https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome?sso=y';
const dryEyeGuide = 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/dry-eye';
const monitorGuide = 'https://www.osha.gov/etools/computer-workstations/components/monitors/';

const tips = [
  {
    id: 'break',
    label: '화면을 볼 때 20분마다 20초씩 먼 곳을 봤어요.',
    reason: '가까운 화면에 계속 초점을 맞추는 시간을 끊어 주는 휴식입니다.',
    source: '미국검안협회',
    url: screenGuide,
  },
  {
    id: 'blink',
    label: '화면에 집중할 때 의식적으로 눈을 깜빡였어요.',
    reason: '화면에 집중할 때는 깜빡임이 줄기 쉽습니다. 깜빡임은 눈물막을 눈 표면에 펴는 데 도움이 됩니다.',
    source: '미국검안협회',
    url: screenGuide,
  },
  {
    id: 'distance',
    label: '모니터를 눈높이보다 조금 아래에 두고 약 50~70cm 떨어져 봤어요.',
    reason: '미국검안협회의 권장 화면 배치인 20~28인치를 약 50~70cm로 환산했습니다.',
    source: '미국검안협회',
    url: screenGuide,
  },
  {
    id: 'glare',
    label: '창문이나 조명이 화면에 반사되는지 살펴봤어요.',
    reason: '반사가 눈에 띄면 화면 방향이나 조명을 조절해 눈부심을 줄일 수 있습니다.',
    source: '미국검안협회',
    url: screenGuide,
  },
  {
    id: 'airflow',
    label: '냉난방기나 선풍기 바람이 눈에 직접 닿지 않게 했어요.',
    reason: '바람과 냉방은 건조 증상을 악화시킬 수 있어 바람 방향을 살펴보는 것이 좋습니다.',
    source: '미국 국립안연구소',
    url: dryEyeGuide,
  },
  {
    id: 'text-size',
    label: '몸을 앞으로 기울이지 않아도 읽을 수 있는 글자 크기로 봤어요.',
    reason: '편하게 앉은 자세에서 글을 읽기 어려우면 글자 크기를 키워 화면까지 거리를 유지합니다.',
    source: '미국 산업안전보건청',
    url: monitorGuide,
  },
];

function formatTimer(leftMs) {
  const totalSeconds = Math.ceil(leftMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
  const displaySeconds = seconds < 10 ? '0' + seconds : seconds;
  return displayMinutes + ':' + displaySeconds;
}

function CareTipsPage({ timer, completedTips, onTipChange }) {
  const {
    leftMs, phase, mode, canChooseMode, toggleLabel, completedRestCount,
    toggleTimer, resetTimer, changeMode,
  } = timer;
  const completedCount = completedTips.length;
  const completionRate = Math.round(completedCount * 100 / tips.length);
  let habitLevel = '아직 체크 없음';
  if (completedCount === tips.length) {
    habitLevel = '모두 실천';
  } else if (completedCount > tips.length / 2) {
    habitLevel = '절반 초과 실천';
  } else if (completedCount === tips.length / 2) {
    habitLevel = '절반 실천';
  } else if (completedCount > 0) {
    habitLevel = '절반 미만 실천';
  }

  let phaseLabel = '20분 타이머';
  if (phase === 'rest') {
    phaseLabel = '20초 휴식';
  } else if (mode === 'demo') {
    phaseLabel = '20초 시연';
  }
  return (
    <div className="page care-page">
      <div className="page-intro">
        <h1>일상 관리 팁</h1>
        <p>화면을 오래 보는 날에 실천할 수 있는 눈 관리 습관입니다.</p>
      </div>

      <section className="info-card" aria-labelledby="habits-heading">
        <h2 id="habits-heading">화면 사용 습관 체크</h2>
        <p>오늘 화면을 보면서 실천한 항목을 체크해 보세요.</p>
        <div className="habit-result" role="status" aria-live="polite">
          <strong>{habitLevel}</strong>
          <span>{tips.length}개 중 {completedCount}개 실천 · {completionRate}%</span>
        </div>
        <ul className="habit-list">
          {tips.map((tip) => (
            <li key={tip.id}>
              <label className="check-control">
                <input
                  type="checkbox"
                  checked={completedTips.filter((item) => item === tip.id).length > 0}
                  onChange={(event) => onTipChange(tip.id, event.target.checked)}
                />
                <span>{tip.label}</span>
              </label>
              <p className="habit-reason">{tip.reason} <a href={tip.url}>{tip.source}</a></p>
            </li>
          ))}
        </ul>
        <section className="habit-method" aria-labelledby="habit-method-heading">
          <h3 id="habit-method-heading">결과를 계산하는 방법</h3>
          <p>체크한 항목 수를 전체 6개로 나누어 백분율을 구하고 정수로 반올림합니다. 0개는 아직 체크 없음, 1~2개는 절반 미만, 3개는 절반, 4~5개는 절반 초과, 6개는 모두 실천으로 표시합니다.</p>
          <p>각 항목은 기관별 권고를 바탕으로 정했고, 결과는 이 사이트에서 기록한 행동의 개수를 보여 줍니다. 증상의 정도나 안구 건조증 여부는 안과 검사를 통해 확인할 수 있습니다.</p>
        </section>
      </section>

      <section className="info-card rule-panel" aria-labelledby="rule-heading">
        <div>
          <h2 id="rule-heading">20-20-20 규칙</h2>
          <p>20분마다 20피트(약 6m) 떨어진 곳을 20초 동안 바라보세요.</p>
          <label className="timer-mode">
            <span>타이머 모드</span>
            <select
              value={mode}
              disabled={!canChooseMode}
              onChange={(event) => changeMode(event.target.value)}
            >
              <option value="standard">기본 20분</option>
              <option value="demo">20초 시연</option>
            </select>
          </label>
          <p className="timer-phase" role="status" aria-live="polite">
            {phaseLabel}
          </p>
          <p className="timer-display">{formatTimer(leftMs)}</p>
          <div className="timer-actions">
            <button className="action-button" type="button" onClick={toggleTimer}>{toggleLabel}</button>
            <button className="action-button secondary-button" type="button" onClick={resetTimer}>초기화</button>
          </div>
          <p className="rest-completed" role="status" aria-live="polite">
            기본 모드 휴식 완료 {completedRestCount}회
          </p>
        </div>
        <video
          className="care-video"
          src={ruleVideo}
          poster={videoPoster}
          controls
          preload="metadata"
          aria-label="20-20-20 규칙 안내 영상"
        >
          브라우저가 영상 재생을 지원하지 않습니다.
        </video>
      </section>

      <section className="info-card tinted-card" aria-labelledby="routine-heading">
        <h2 id="routine-heading">공부할 때 적용하는 방법</h2>
        <ol className="routine-list">
          <li><strong>시작 전</strong> 화면 글자 크기를 키워 편하게 읽을 수 있는지 확인하고, 창문이나 조명의 반사가 눈에 띄면 모니터 방향을 조절하세요.</li>
          <li><strong>집중하는 중</strong> 타이머가 울리면 화면에서 시선을 떼고 20초 동안 창밖이나 복도 끝처럼 먼 곳을 바라보세요.</li>
          <li><strong>공부를 마친 뒤</strong> 오늘 실천한 항목을 체크하고, 다음에 바꾸기 쉬운 습관 한 가지를 골라 보세요.</li>
        </ol>
      </section>

      <section className="info-card" aria-labelledby="daily-eye-care-heading">
        <h2 id="daily-eye-care-heading">렌즈를 쓰거나 눈이 건조한 날</h2>
        <ul>
          <li>콘택트렌즈를 만지기 전에는 손을 씻고 잘 말리고, 샤워나 수영 전에는 렌즈를 빼세요.</li>
          <li>건조한 실내에서는 가습이 도움이 될 수 있습니다. 바깥에서 바람이 강할 때는 눈 주변을 감싸는 선글라스가 바람을 막아 줍니다.</li>
          <li>가벼운 건조함에는 인공눈물이 쓰입니다. 건조함이 반복되면 안과에서 원인을 확인하세요.</li>
          <li>눈꺼풀 관리가 필요하다고 안내받았다면 감은 눈에 따뜻한 수건을 대는 온찜질을 활용할 수 있습니다.</li>
        </ul>
        <p className="resource-links">
          <a href="https://www.cdc.gov/contact-lenses/prevention/">미국 질병통제예방센터 렌즈 관리</a>
          {' · '}
          <a href={dryEyeGuide}>미국 국립안연구소 안구 건조증</a>
          {' · '}
          <a href="https://www.nhs.uk/symptoms/dry-eyes/">영국 NHS 눈꺼풀 관리</a>
        </p>
      </section>
    </div>
  );
}

export default CareTipsPage;
