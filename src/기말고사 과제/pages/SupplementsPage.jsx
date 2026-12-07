import React, { useRef, useState } from 'react';
import omega3Capsules from '../assets/omega3-softgels.jpg';
import luteinCapsules from '../assets/lutein-softgels.png';
import krillOilCapsules from '../assets/krill-oil-softgels.png';
import salmon from '../assets/salmon.jpg';
import spinach from '../assets/spinach.jpg';
import shrimp from '../assets/shrimp.jpg';
import vitaminACapsules from '../assets/vitamin-a-retinol.jpg';
import vitaminDTablets from '../assets/vitamin-d-tablets.jpg';
import carrots from '../assets/carrot-bunches.jpg';
import egg from '../assets/egg-yolk.jpg';
import vitaminCTablets from '../assets/vitamin-c-tablets.jpg';
import vitaminECapsules from '../assets/vitamin-e-softgels.jpg';
import zincPills from '../assets/zinc-pills.jpg';
import corn from '../assets/yellow-corn.jpg';
import orange from '../assets/orange.jpg';
import almonds from '../assets/almonds.jpg';
import oysters from '../assets/oysters.jpg';
import cashews from '../assets/cashews.jpg';

const aredsGuide = 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/age-related-macular-degeneration/nutritional-supplements-age-related-macular-degeneration';

const supplements = [
  {
    id: 'omega3',
    name: '오메가-3',
    image: omega3Capsules,
    alt: '어유를 담은 금빛 오메가-3 연질캡슐',
    food: { image: salmon, alt: '나무 도마에 놓인 연어 두 조각', name: '연어' },
    description: 'EPA와 DHA는 오메가-3 지방산으로, 고등어와 연어 같은 생선에 들어 있습니다.',
    sources: '고등어, 연어, 정어리 등에서 EPA와 DHA를 얻을 수 있습니다. 아마씨유에는 식물성 오메가-3인 ALA가 들어 있습니다.',
    caution: '라벨 앞면의 어유 총량과 EPA·DHA 함량을 구분해 보세요. EPA와 DHA가 따로 표시되면 두 수치를 확인할 수 있습니다.',
    reference: 'https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/',
  },
  {
    id: 'lutein',
    name: '루테인',
    image: luteinCapsules,
    alt: '루테인을 담은 주황색 연질캡슐',
    food: { image: spinach, alt: '흰 그릇에 담긴 시금치 잎', name: '시금치' },
    description: '황반 색소를 구성하는 성분으로, 시금치와 케일 등에도 들어 있습니다.',
    sources: '시금치, 케일, 브로콜리 같은 녹색 채소와 옥수수, 달걀노른자에 들어 있습니다.',
    caution: '제아잔틴과 함께 들어 있는 제품은 라벨에서 두 성분의 이름과 함량을 각각 확인하세요.',
    reference: aredsGuide,
  },
  {
    id: 'astaxanthin',
    name: '아스타잔틴',
    image: krillOilCapsules,
    alt: '유리 그릇에 담긴 붉은 크릴오일 연질캡슐',
    imageNote: '아스타잔틴을 함유한 크릴오일 캡슐 예시',
    food: { image: shrimp, alt: '흰 그릇에 담긴 익힌 새우', name: '새우' },
    description: '새우와 연어에 들어 있으며, 미세조류에서도 얻을 수 있는 성분입니다.',
    sources: '연어와 청어알에 들어 있습니다. 크릴오일이나 헤마토코쿠스 미세조류 추출물도 제품 원료로 쓰입니다.',
    caution: '크릴오일이나 미세조류 추출물의 전체 양과 그 안의 아스타잔틴 양을 구분해 확인하세요.',
  },
  {
    id: 'vitamin-a',
    name: '비타민 A',
    image: vitaminACapsules,
    alt: '은색 포장에 담긴 초록색 비타민 A 캡슐',
    imageNote: '비타민 A(레티닐 아세테이트) 제품 예시',
    food: { image: carrots, alt: '잎이 달린 주황색 당근 묶음', name: '당근' },
    description: '정상적인 시각 기능에 필요한 지용성 비타민입니다.',
    sources: '당근과 고구마의 베타카로틴은 몸에서 비타민 A로 바뀔 수 있습니다. 달걀과 유제품에도 비타민 A가 들어 있습니다.',
    caution: '레티놀 등으로 표시된 비타민 A가 여러 제품에 들어 있는지 확인하세요. 임신 중이거나 임신을 계획 중이라면 복용 전 전문가와 상담하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/VitaminA-Consumer/',
  },
  {
    id: 'vitamin-d',
    name: '비타민 D',
    image: vitaminDTablets,
    alt: '둥글고 흰 비타민 D2 정제',
    imageNote: '비타민 D2 정제 예시',
    food: { image: egg, alt: '반으로 갈라 노른자가 보이는 삶은 달걀', name: '달걀노른자' },
    description: '칼슘 흡수와 뼈 건강에 필요한 지용성 비타민입니다.',
    sources: '연어와 고등어는 비타민 D가 들어 있는 식품입니다. 달걀노른자에도 소량 들어 있으며, 보충제는 주로 D2나 D3 형태입니다.',
    caution: '여러 제품을 복용 중이라면 비타민 D가 겹치는지 살펴보고 전체 섭취량을 확인하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/VitaminD-Consumer/',
  },
  {
    id: 'zeaxanthin',
    name: '제아잔틴',
    image: corn,
    alt: '노란 옥수수 알갱이',
    imageNote: '식품 예시 · 옥수수',
    food: { image: corn, alt: '노란 옥수수 알갱이', name: '옥수수' },
    description: '루테인과 함께 황반 색소를 구성하는 카로티노이드입니다.',
    sources: '옥수수와 달걀노른자 등에서 섭취할 수 있습니다. 보충제에서는 루테인과 함께 표시되는 경우가 있습니다.',
    caution: '라벨에서 루테인과 제아잔틴의 함량을 각각 확인하세요. AREDS2는 특정 단계의 황반변성 환자에 대해 연구된 배합입니다.',
    reference: aredsGuide,
  },
  {
    id: 'vitamin-c',
    name: '비타민 C',
    image: vitaminCTablets,
    alt: '비타민 C 보충제 정제',
    food: { image: orange, alt: '오렌지와 반으로 자른 오렌지', name: '오렌지' },
    description: '세포를 산화 손상으로부터 보호하는 데 관여하는 수용성 비타민입니다.',
    sources: '오렌지, 키위, 딸기, 파프리카 등에 들어 있습니다. 제품에서는 아스코르브산으로 표시되기도 합니다.',
    caution: '종합비타민과 비타민 C 단일 제품을 함께 볼 때는 1회분의 함량과 성분이 겹치는지 확인하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/VitaminC-Consumer/',
  },
  {
    id: 'vitamin-e',
    name: '비타민 E',
    image: vitaminECapsules,
    alt: '비타민 E 보충제 캡슐',
    food: { image: almonds, alt: '아몬드 여러 알을 담은 사진', name: '아몬드' },
    description: '항산화 작용에 관여하는 지용성 비타민입니다.',
    sources: '아몬드와 해바라기씨 등 견과류와 씨앗, 해바라기유 같은 식물성 기름에 들어 있습니다.',
    caution: '제품마다 함량과 단위가 다를 수 있습니다. 항응고제나 항혈소판제를 복용 중이라면 보충제 사용 전 의사나 약사에게 확인하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/VitaminE-Consumer/',
  },
  {
    id: 'zinc',
    name: '아연',
    image: zincPills,
    alt: '아연 보충제 정제',
    food: { image: oysters, alt: '껍데기를 열어 놓은 굴', name: '굴' },
    description: '정상적인 면역 기능과 단백질 생성에 필요한 미네랄입니다.',
    sources: '굴과 소고기, 생선, 콩류 등이 아연을 제공하는 식품입니다. 제품 제형에는 글루콘산아연이나 황산아연 등이 있습니다.',
    caution: '아연을 과량 섭취하면 구리 흡수에 영향을 줄 수 있습니다. 여러 제품을 복용할 경우 아연 함량이 겹치는지 확인하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/Zinc-Consumer/',
  },
  {
    id: 'copper',
    name: '구리',
    image: cashews,
    alt: '생 캐슈너트 여러 알',
    imageNote: '식품 예시 · 캐슈너트',
    food: { image: cashews, alt: '생 캐슈너트 여러 알', name: '캐슈너트' },
    description: '에너지 생성과 철의 대사에 관여하는 미량 미네랄입니다.',
    sources: '캐슈너트 등 견과류, 씨앗, 갑각류나 조개류 등에서 섭취할 수 있습니다.',
    caution: '복합 제품 라벨에서 구리 함량과 표시 단위(mg 또는 μg)를 확인하세요.',
    reference: 'https://ods.od.nih.gov/factsheets/Copper-Consumer/',
  },
];

function SupplementCard({ supplement, isFavorite, onFavoriteChange, onImageClick }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = supplement.id + '-details';

  return (
    <article className="supplement-card">
      <button
        className="image-button"
        type="button"
        onClick={onImageClick}
        aria-label={supplement.name + ' 이미지 확대'}
      >
        <img src={supplement.image} alt={supplement.alt} />
      </button>

      <div className="supplement-copy">
        <h2>{supplement.name}</h2>
        {supplement.imageNote && <p className="supplement-image-note">{supplement.imageNote}</p>}
        <p>{supplement.description}</p>
        <label className="check-control supplement-favorite">
          <input
            type="checkbox"
            checked={isFavorite}
            aria-label={supplement.name + ' 관심 표시'}
            onChange={(event) => onFavoriteChange(supplement.id, event.target.checked)}
          />
          <span>관심 영양제</span>
        </label>
        <button
          className="action-button secondary-button"
          type="button"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? '접기' : '상세 보기'}
        </button>
        <div className="supplement-detail" id={detailsId} hidden={!expanded}>
          <h3>식품과 원료</h3>
          <p>{supplement.sources}</p>
          {expanded && supplement.image !== supplement.food.image && (
            <div className="supplement-food-example">
              <img src={supplement.food.image} alt={supplement.food.alt} />
              <p>식품 예시 · {supplement.food.name}</p>
            </div>
          )}
          {supplement.caution && (
            <div className="supplement-caution">
              <h3>복용 전 확인</h3>
              <p>{supplement.caution}</p>
              {supplement.reference && (
                <p className="resource-links"><a href={supplement.reference}>{supplement.name} 참고 자료</a></p>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function SupplementsPage({ favoriteIds, favoritesOnly, onFavoriteChange, onFavoritesOnlyChange }) {
  const [imageIndex, setImageIndex] = useState(0);
  const gallery = useRef(null);
  function isFavorite(id) {
    return favoriteIds.filter((favoriteId) => favoriteId === id).length > 0;
  }

  const visibleSupplements = favoritesOnly
    ? supplements.filter((supplement) => isFavorite(supplement.id))
    : supplements;
  const lastImageIndex = visibleSupplements.length - 1;
  const currentImageIndex = Math.min(imageIndex, lastImageIndex);
  const selected = visibleSupplements[currentImageIndex];

  function openImage(index) {
    setImageIndex(index);
    gallery.current.showModal();
  }

  function closeImage() {
    gallery.current.close();
  }

  function moveImage(step) {
    setImageIndex((index) => Math.max(0, Math.min(index + step, lastImageIndex)));
  }

  function handleImageKeys(event) {
    if (event.key === 'ArrowLeft') {
      moveImage(-1);
    } else if (event.key === 'ArrowRight') {
      moveImage(1);
    }
  }

  return (
    <div className="page">
      <div className="page-intro">
        <h1>눈 건강과 영양제</h1>
        <p>영양 성분 {supplements.length}종의 특징과 식품 예시를 살펴보세요.</p>
        <div className="supplement-filter">
          <label className="check-control">
            <input
              type="checkbox"
              checked={favoritesOnly}
              onChange={(event) => onFavoritesOnlyChange(event.target.checked)}
            />
            <span>선택한 항목만 보기</span>
          </label>
          <span className="supplement-result-count" role="status">전체 {supplements.length}종 중 {visibleSupplements.length}종 표시</span>
        </div>
      </div>

      <div className="supplement-grid">
        {visibleSupplements.map((supplement, index) => (
          <SupplementCard
            key={supplement.id}
            supplement={supplement}
            isFavorite={isFavorite(supplement.id)}
            onFavoriteChange={onFavoriteChange}
            onImageClick={() => openImage(index)}
          />
        ))}
      </div>

      {visibleSupplements.length === 0 && (
        <p className="info-card">선택한 영양제가 없어요. 전체 목록에서 관심 영양제를 체크해 보세요.</p>
      )}

      <section className="info-card tinted-card" aria-labelledby="supplement-notice">
        <h2 id="supplement-notice">영양제 라벨에서 확인할 점</h2>
        <ul>
          <li>라벨에 표시된 1회 섭취량과 그 분량에 들어 있는 성분별 함량을 함께 확인하세요.</li>
          <li>종합비타민과 단일 성분 제품을 함께 복용할 때는 성분이 겹치는지 확인하세요.</li>
          <li>복용 중인 약이 있다면 제품 라벨을 의사나 약사에게 보여주고 함께 복용할 수 있는지 확인하세요.</li>
        </ul>
      </section>

      <section className="info-card" aria-labelledby="supplement-research-heading">
        <h2 id="supplement-research-heading">연구에서 확인한 내용</h2>
        <h3>안구 건조증과 오메가-3</h3>
        <p>중등도에서 중증의 안구 건조증 환자를 대상으로 한 DREAM 연구에서는 오메가-3 보충제를 먹은 그룹과 위약을 먹은 그룹의 증상 개선에 유의한 차이가 없었습니다.</p>
        <p className="resource-links">
          <a href="https://www.nei.nih.gov/research-and-training/research-news/omega-3s-fish-oil-supplements-no-better-placebo-dry-eye">미국 국립안연구소 DREAM 연구</a>
        </p>
        <h3 className="supplement-research-topic">황반변성과 AREDS2 배합</h3>
        <p>AREDS2 배합에는 루테인, 제아잔틴, 비타민 C·E, 아연, 구리가 들어 있습니다. 중기 황반변성 등 특정 단계에서 질환의 진행을 늦추는지를 연구한 배합입니다. 사용 여부는 질환 단계와 복용 중인 약을 고려해 안과에서 판단합니다.</p>
        <p className="resource-links">
          <a href={aredsGuide}>미국 국립안연구소 AREDS2 안내</a>
        </p>
      </section>

      <p className="supplement-photo-credits">
        제품 사진{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Fish_Oil_Capsules.jpg">Oddman47</a>
        {' · '}
        <a href="https://doi.org/10.31989/ffhd.v15i5.1605">Lee 외, 그림 일부</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Krill_oil_capsules_cropped.png">Dympies</a>
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:%D0%A0%D0%95%D0%A2%D0%98%D0%9D%D0%9E%D0%9B%D0%90_%D0%90%D0%A6%D0%95%D0%A2%D0%90%D0%A2_(%D0%92%D0%B8%D1%82%D0%B0%D0%BC%D0%B8%D0%BD_%D0%90)._%D0%A4%D0%BE%D1%82%D0%BE_%E2%84%96_2.jpg">Schekinov Alexey Victorovich (비타민 A)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Vitamin_D_pills.jpg">Mx. Granger (비타민 D, CC0)</a>
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:Vitamin_C_supplements_2.jpg">Mx. Granger (비타민 C, CC0)</a>
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:Vitamin_E_(31992676570).jpg">John Liu / Oregon State University (비타민 E)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Zinc_pills.jpg">Mx. Granger (아연, CC0)</a>
        <br />
        식품 사진{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Carrot_bunches.jpg">Jeffery Martin (당근, CC0)</a>
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:Hard_boiled_egg.jpg">Bev Sykes (달걀)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>{')'}
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:Yellow_corn.jpg">Dalia fathallah (옥수수)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Orange-Whole-%26-Split.jpg">Evan-Amos (오렌지, 퍼블릭 도메인)</a>
        {' · '}
        <a href="https://commons.wikimedia.org/wiki/File:Almonds_1.jpg">David R. Tribble (아몬드)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Raw_oysters.jpg">kallerna (굴)</a>
        {' ('}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{') · '}
        <a href="https://commons.wikimedia.org/wiki/File:Raw_Cashew_nuts.jpg">Mmaua1 (캐슈너트, CC0)</a>
        {' · 일부 사진 크기 조정'}
      </p>

      <dialog className="image-gallery" ref={gallery} aria-labelledby="gallery-title" onKeyDown={handleImageKeys}>
        {selected && (
          <div>
            <div className="gallery-heading">
              <h2 id="gallery-title">{selected.name}</h2>
              <button className="action-button secondary-button" type="button" onClick={closeImage}>닫기</button>
            </div>
            <img src={selected.image} alt={selected.alt} />
            {selected.imageNote && <p className="supplement-image-note">{selected.imageNote}</p>}
            <div className="gallery-navigation">
              <button className="action-button secondary-button" type="button" onClick={() => moveImage(-1)} disabled={currentImageIndex === 0}>
                이전
              </button>
              <span role="status" aria-live="polite">{currentImageIndex + 1} / {visibleSupplements.length}</span>
              <button className="action-button secondary-button" type="button" onClick={() => moveImage(1)} disabled={currentImageIndex === lastImageIndex}>
                다음
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export default SupplementsPage;
