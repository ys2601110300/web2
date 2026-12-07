import React from 'react';

const symptoms = [
  '모래가 들어간 듯한 이물감',
  '눈이 뻑뻑하거나 따가운 느낌',
  '눈이 붉어지거나 빛이 불편함',
  '시야가 흐릿하게 느껴짐',
];

const causes = [
  {
    title: '마이봄샘 기능 장애',
    description: '눈꺼풀 가장자리의 기름샘이 막히면 눈물을 보호하는 기름층이 부족해져 눈물이 빠르게 증발합니다.',
  },
  {
    title: '환경적 요인',
    description: '건조한 실내 공기, 화면을 오래 볼 때 줄어드는 깜빡임, 자외선·바람·미세먼지 등이 영향을 줄 수 있습니다.',
  },
  {
    title: '전신 질환 및 약물',
    description: '쇼그렌증후군과 류마티스관절염 같은 자가면역 질환이나 항히스타민제·이뇨제·항우울제 등의 부작용과 관련될 수 있습니다.',
  },
  {
    title: '기타 요인',
    description: '노화에 따른 눈물 분비 감소, 굴절교정 수술 후 변화, 콘택트렌즈 장시간 착용도 영향을 줄 수 있습니다.',
  },
];

function IntroductionPage({ blink }) {
  const { count, secondsLeft, status, history, recordBlink, startMeasurement } = blink;
  const measuring = status === 'running';
  const finished = status === 'finished';
  let startLabel = '측정 시작';
  if (measuring) {
    startLabel = '측정 중';
  } else if (finished) {
    startLabel = '다시 측정';
  }
  return (
    <div className="page intro-page">
      <section className="intro-hero">
        <div className="intro-copy">
          <h1>눈이 쉴 시간을<br />챙겨보세요</h1>
          <p>화면을 오래 보는 날, 깜빡임을 세고<br />잠깐의 휴식을 챙겨보세요.</p>
          <a className="hero-action" href="#blink-heading">1분 깜빡임 측정</a>
        </div>
      </section>

      <div className="intro-content">
        <section className="info-card tinted-card blink-panel" aria-labelledby="blink-heading">
          <h2 id="blink-heading">깜빡임 횟수 체크</h2>
          <p>1분 동안 눈을 깜빡일 때마다 버튼을 눌러 횟수를 세어 보세요.</p>
          <div className="blink-readout">
            <p className="blink-count" role="status" aria-live="polite">
              {finished ? '1분 동안 ' + count + '회' : count + '회'}
            </p>
            {measuring && <p className="blink-time">남은 시간 {secondsLeft}초</p>}
          </div>
          <div className="blink-controls">
            <button className="action-button" type="button" onClick={startMeasurement} disabled={measuring}>
              {startLabel}
            </button>
            <button className="action-button secondary-button" type="button" onClick={recordBlink} disabled={!measuring}>
              깜빡!
            </button>
          </div>

          <p className="blink-note">깜빡임 횟수는 평소 습관을 살펴보는 참고 기록입니다.</p>
          <section className="blink-history" aria-labelledby="blink-history-heading">
            <h3 id="blink-history-heading">최근 측정 기록</h3>
            {history.length === 0 ? (
              <p>1분 측정을 마치면 여기에 기록돼요.</p>
            ) : (
              <ul className="blink-history-list">
                {history.map((record) => (
                  <li key={record.id}>
                    <span>{record.id}번째 측정</span>
                    <strong>{record.count}회</strong>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </section>

        <section className="intro-guide" aria-labelledby="dry-eye-heading">
          <h2 id="dry-eye-heading">안구 건조증이란</h2>
          <p>안구 건조증(건성안)은 눈물이 줄거나 눈물막에 이상이 생겨 눈 표면이 충분히 보호되지 않는 상태입니다. 눈물막이 불안정하면 눈 표면이 자극을 받아 불편함이나 염증이 생길 수 있습니다.</p>
          <h3>흔한 증상</h3>
          <ul className="symptom-list">
            {symptoms.map((symptom) => <li key={symptom}>{symptom}</li>)}
          </ul>
          <h3>발생 원인</h3>
          <div className="cause-grid">
            {causes.map((cause) => (
              <article className="info-card" key={cause.title}>
                <h4>{cause.title}</h4>
                <p>{cause.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="intro-support" aria-labelledby="dry-eye-questions-heading">
        <h2 id="dry-eye-questions-heading">눈물막과 안구 건조증</h2>
        <div className="intro-support-grid">
          <article className="info-card">
            <h3>눈물막은 어떤 일을 하나요?</h3>
            <p>눈물막은 눈 표면을 덮는 얇은 막입니다. 기름 성분은 눈물이 빨리 마르는 것을 줄이고, 물과 점액 성분은 수분을 공급하고 눈물이 표면에 고르게 퍼지도록 돕습니다.</p>
          </article>
          <article className="info-card tinted-card">
            <h3>눈물이 나는데도 눈이 건조할 수 있나요?</h3>
            <p>그럴 수 있습니다. 건조해진 눈 표면이 자극을 받으면 몸이 반응해 눈물이 날 수 있습니다. 눈물이 흐르는 것과 눈물막이 눈 표면을 안정적으로 덮는 것은 서로 다른 현상입니다.</p>
          </article>
        </div>
        <p className="resource-links">
          <a href="https://www.nei.nih.gov/sites/default/files/health-pdfs/factsaboutdryeye.pdf">미국 국립안연구소 눈물막 설명</a>
          {' · '}
          <a href="https://www.mayoclinic.org/diseases-conditions/dry-eyes/symptoms-causes/syc-20371863">메이요 클리닉 안구 건조증 증상</a>
        </p>
      </section>

      <section className="intro-support" aria-labelledby="dry-eye-management-heading">
        <h2 id="dry-eye-management-heading">안구 건조증 관리와 검사</h2>
        <div className="intro-support-grid">
          <article className="info-card tinted-card">
            <h3>화면을 오래 볼 때</h3>
            <ul>
              <li>화면을 보다가 중간중간 시선을 떼고 눈을 쉬게 하세요.</li>
              <li>눈이 뻑뻑할 때는 잠깐 멈추고 눈을 천천히 깜빡여 보세요.</li>
              <li>선풍기나 에어컨 바람이 눈에 바로 닿으면 방향을 바꿔 보세요.</li>
            </ul>
          </article>
          <article className="info-card">
            <h3>안과에서 확인하는 내용</h3>
            <p>건조함이나 흐릿함이 반복돼 일상에 불편을 느끼면 안과에서 원인을 확인할 수 있습니다.</p>
            <p>검사에서는 눈물이 얼마나 나오는지, 눈물막이 얼마나 오래 유지되는지, 눈꺼풀과 눈 표면의 상태는 어떤지 살펴봅니다.</p>
          </article>
        </div>
        <p className="resource-links">
          미국 국립안연구소{' '}
          <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/dry-eye">안구 건조증 안내</a>
          {' · '}
          <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/dry-eye/testing-dry-eye">검사 안내</a>
        </p>
      </section>
    </div>
  );
}

export default IntroductionPage;
