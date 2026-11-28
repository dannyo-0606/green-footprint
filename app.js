(function () {
  'use strict';

  /* =========================================================
   * 1. SVG ILLUSTRATIONS (Consistent Hand-Drawn Pastel Style)
   * ========================================================= */
  function getEarthCharacterSVG(size = 210, mood = 'happy') {
    const mouth = mood === 'cheer'
      ? '<path d="M90 107 Q100 119 110 107 Z" fill="#E87A70" stroke="#365B45" stroke-width="2" stroke-linejoin="round"/>'
      : '<path d="M91 107 Q100 115 109 107" fill="none" stroke="#365B45" stroke-width="2.6" stroke-linecap="round"/>';
    return `
      <svg viewBox="0 0 200 200" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Soft Aura -->
        <circle cx="100" cy="105" r="76" fill="#E4EFE3" opacity="0.65"/>
        <!-- Wind Turbine (Top Left) -->
        <g transform="translate(26,34)">
          <line x1="14" y1="18" x2="14" y2="48" stroke="#5F6B62" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M14 18 L6 6 L16 14 Z" fill="#FFFDF8" stroke="#365B45" stroke-width="1.5"/>
          <path d="M14 18 L28 16 L16 21 Z" fill="#FFFDF8" stroke="#365B45" stroke-width="1.5"/>
          <path d="M14 18 L11 31 L17 20 Z" fill="#FFFDF8" stroke="#365B45" stroke-width="1.5"/>
          <circle cx="14" cy="18" r="2.5" fill="#F3D98B" stroke="#365B45" stroke-width="1.3"/>
        </g>
        <!-- Lightbulb (Top Right) -->
        <g transform="translate(148,28)">
          <circle cx="14" cy="14" r="10" fill="#F3D98B" stroke="#365B45" stroke-width="1.8"/>
          <path d="M10 23 H18 L17 27 H11 Z" fill="#D6E6D5" stroke="#365B45" stroke-width="1.5"/>
          <path d="M14 1 V-3 M25 6 L28 3 M3 6 L0 3" stroke="#D9AD3E" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <!-- Solar Panel (Bottom Right) -->
        <g transform="translate(146,136)">
          <polygon points="4,16 32,10 38,26 10,32" fill="#6BB6D6" stroke="#365B45" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="18" y1="13" x2="24" y2="29" stroke="#FFFDF8" stroke-width="1.2"/>
          <line x1="7" y1="24" x2="35" y2="18" stroke="#FFFDF8" stroke-width="1.2"/>
          <line x1="23" y1="29" x2="23" y2="38" stroke="#365B45" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Leaves (Bottom Left) -->
        <g transform="translate(22,138)">
          <path d="M18 26 C8 20, 6 8, 18 4 C26 10, 26 20, 18 26 Z" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
          <path d="M18 26 C26 24, 34 18, 32 10 C24 10, 18 18, 18 26 Z" fill="#A8E6D0" stroke="#365B45" stroke-width="1.6"/>
        </g>
        <!-- Sprout on Top of Earth -->
        <g transform="translate(100,45)">
          <path d="M0 14 Q0 2 0 -4" stroke="#365B45" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M0 4 C-12 2, -16 -8, -4 -10 C2 -8, 2 0, 0 4 Z" fill="#9ED39A" stroke="#365B45" stroke-width="1.8"/>
          <path d="M0 2 C12 0, 16 -10, 4 -11 C-2 -8, -1 0, 0 2 Z" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
        </g>
        <!-- Earth Body -->
        <circle cx="100" cy="108" r="50" fill="#9FDDF0" stroke="#365B45" stroke-width="2.6"/>
        <!-- Continents -->
        <path d="M62 86 C70 76, 86 78, 88 90 C90 100, 74 104, 68 114 C60 110, 56 96, 62 86 Z" fill="#8FAF91"/>
        <path d="M114 74 C128 74, 142 86, 138 102 C134 114, 120 112, 114 102 C108 92, 106 78, 114 74 Z" fill="#8FAF91"/>
        <path d="M88 128 C98 122, 118 126, 122 140 C110 150, 90 150, 82 140 C80 135, 84 130, 88 128 Z" fill="#9ED39A"/>
        <!-- Closed Smiling Eyes -->
        <path d="M78 96 Q84 90 90 96" fill="none" stroke="#365B45" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M110 96 Q116 90 122 96" fill="none" stroke="#365B45" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Rosy Cheeks -->
        <ellipse cx="75" cy="104" rx="5.5" ry="3.5" fill="#F4A89F" opacity="0.75"/>
        <ellipse cx="125" cy="104" rx="5.5" ry="3.5" fill="#F4A89F" opacity="0.75"/>
        ${mouth}
        <!-- Cute Hands Holding Heart/Leaf -->
        <circle cx="52" cy="112" r="6" fill="#FFFDF8" stroke="#365B45" stroke-width="2"/>
        <circle cx="148" cy="112" r="6" fill="#FFFDF8" stroke="#365B45" stroke-width="2"/>
      </svg>`;
  }

  function getMiniEarthSVG() {
    return `
      <svg viewBox="0 0 36 36" width="28" height="28" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="18" cy="19" r="13" fill="#9FDDF0" stroke="#365B45" stroke-width="1.8"/>
        <path d="M10 15 C14 11, 18 14, 16 20 C13 22, 9 20, 10 15 Z" fill="#8FAF91"/>
        <path d="M21 13 C26 14, 28 20, 24 23 C20 23, 19 17, 21 13 Z" fill="#8FAF91"/>
        <path d="M13 18 Q15 16 17 18" fill="none" stroke="#365B45" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M20 18 Q22 16 24 18" fill="none" stroke="#365B45" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M15.5 22 Q18 24.5 20.5 22" fill="none" stroke="#365B45" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M18 6 C15 2, 11 3, 13 6 C15 8, 18 6, 18 6 Z" fill="#8FAF91" stroke="#365B45" stroke-width="1.2"/>
      </svg>`;
  }

  function getPineStageSVG(stageIndex) {
    const ground = '<ellipse cx="90" cy="154" rx="56" ry="12" fill="#D6E8D0" stroke="#365B45" stroke-width="1.6"/>';
    if (stageIndex === 0) {
      return `<svg viewBox="0 0 180 180" width="160" height="160">${ground}
        <path d="M90 148 C78 142, 76 124, 90 116 C104 124, 102 142, 90 148 Z" fill="#C9A26D" stroke="#365B45" stroke-width="2.2"/>
        <path d="M90 116 C90 107, 96 102, 101 100" fill="none" stroke="#6F9272" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="90" cy="134" r="3" fill="#FFF5E6" opacity="0.6"/>
      </svg>`;
    }
    if (stageIndex === 1) {
      return `<svg viewBox="0 0 180 180" width="160" height="160">${ground}
        <path d="M90 150 Q90 120 90 106" stroke="#365B45" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M90 120 C72 114, 66 96, 82 94 C90 98, 90 112, 90 120 Z" fill="#9ED39A" stroke="#365B45" stroke-width="2"/>
        <path d="M90 116 C108 110, 114 92, 98 90 C90 94, 90 108, 90 116 Z" fill="#8FAF91" stroke="#365B45" stroke-width="2"/>
      </svg>`;
    }
    if (stageIndex === 2) {
      return `<svg viewBox="0 0 180 180" width="160" height="160">${ground}
        <rect x="85" y="114" width="10" height="38" rx="4" fill="#9C7A54" stroke="#365B45" stroke-width="2"/>
        <polygon points="90,54 58,104 122,104" fill="#8FAF91" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="90,78 52,126 128,126" fill="#6F9272" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`;
    }
    if (stageIndex === 3) {
      return `<svg viewBox="0 0 180 180" width="160" height="160">${ground}
        <rect x="83" y="116" width="14" height="38" rx="5" fill="#8E6B47" stroke="#365B45" stroke-width="2"/>
        <polygon points="90,34 56,82 124,82" fill="#9ED39A" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="90,58 48,108 132,108" fill="#8FAF91" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="90,82 42,130 138,130" fill="#5D8664" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 180 180" width="160" height="160">${ground}
      <circle cx="90" cy="86" r="62" fill="#E4EFE3" opacity="0.65"/>
      <rect x="81" y="116" width="18" height="40" rx="5" fill="#7D5C3B" stroke="#365B45" stroke-width="2.2"/>
      <polygon points="90,22 54,70 126,70" fill="#A5D9A0" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="90,44 46,94 134,94" fill="#8FAF91" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="90,68 40,116 140,116" fill="#5E8B67" stroke="#365B45" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="90,90 36,136 144,136" fill="#365B45" stroke="#284634" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="52" cy="40" r="4" fill="#F3D98B"/>
      <circle cx="132" cy="48" r="3.5" fill="#F3D98B"/>
      <circle cx="140" cy="84" r="3" fill="#F3D98B"/>
    </svg>`;
  }

  function getAnimalIllustrationSVG(type) {
    switch (type) {
      case 'polarbear':
        return `<svg viewBox="0 0 140 140" width="120" height="120"><circle cx="70" cy="70" r="58" fill="#E2F4FA"/>
          <ellipse cx="70" cy="112" rx="44" ry="12" fill="#FFFFFF" stroke="#8DD5EA" stroke-width="2"/>
          <circle cx="48" cy="48" r="10" fill="#FFFDF8" stroke="#365B45" stroke-width="2"/>
          <circle cx="92" cy="48" r="10" fill="#FFFDF8" stroke="#365B45" stroke-width="2"/>
          <circle cx="70" cy="74" r="28" fill="#FFFDF8" stroke="#365B45" stroke-width="2.2"/>
          <circle cx="59" cy="69" r="2.8" fill="#365B45"/><circle cx="81" cy="69" r="2.8" fill="#365B45"/>
          <ellipse cx="70" cy="79" rx="7" ry="5" fill="#E4EFE3"/>
          <circle cx="70" cy="77" r="3" fill="#365B45"/>
          <path d="M66 83 Q70 86 74 83" fill="none" stroke="#365B45" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;
      case 'penguin':
        return `<svg viewBox="0 0 140 140" width="120" height="120"><circle cx="70" cy="70" r="58" fill="#E2F4FA"/>
          <ellipse cx="70" cy="80" rx="28" ry="35" fill="#465D6B" stroke="#365B45" stroke-width="2"/>
          <ellipse cx="70" cy="85" rx="20" ry="26" fill="#FFFDF8"/>
          <circle cx="60" cy="68" r="2.8" fill="#365B45"/><circle cx="80" cy="68" r="2.8" fill="#365B45"/>
          <polygon points="70,72 64,79 76,79" fill="#F3D98B" stroke="#365B45" stroke-width="1.5"/>
          <ellipse cx="55" cy="114" rx="8" ry="4" fill="#F3D98B" stroke="#365B45" stroke-width="1.5"/>
          <ellipse cx="85" cy="114" rx="8" ry="4" fill="#F3D98B" stroke="#365B45" stroke-width="1.5"/>
        </svg>`;
      case 'turtle':
        return `<svg viewBox="0 0 140 140" width="120" height="120"><circle cx="70" cy="70" r="58" fill="#D9F3F5"/>
          <ellipse cx="44" cy="58" rx="12" ry="7" transform="rotate(-28 44 58)" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
          <ellipse cx="96" cy="58" rx="12" ry="7" transform="rotate(28 96 58)" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
          <ellipse cx="48" cy="96" rx="10" ry="6" transform="rotate(25 48 96)" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
          <ellipse cx="92" cy="96" rx="10" ry="6" transform="rotate(-25 92 96)" fill="#8FAF91" stroke="#365B45" stroke-width="1.8"/>
          <circle cx="70" cy="40" r="12" fill="#9ED39A" stroke="#365B45" stroke-width="2"/>
          <circle cx="66" cy="38" r="2" fill="#365B45"/><circle cx="74" cy="38" r="2" fill="#365B45"/>
          <ellipse cx="70" cy="78" rx="24" ry="28" fill="#5D8664" stroke="#365B45" stroke-width="2.2"/>
          <polygon points="70,62 60,72 64,86 76,86 80,72" fill="#8FAF91" stroke="#365B45" stroke-width="1.4"/>
        </svg>`;
      case 'koala':
        return `<svg viewBox="0 0 140 140" width="120" height="120"><circle cx="70" cy="70" r="58" fill="#E4EFE3"/>
          <circle cx="40" cy="60" r="14" fill="#B5BFC2" stroke="#365B45" stroke-width="2"/>
          <circle cx="100" cy="60" r="14" fill="#B5BFC2" stroke="#365B45" stroke-width="2"/>
          <circle cx="40" cy="60" r="7" fill="#FFF5E6"/><circle cx="100" cy="60" r="7" fill="#FFF5E6"/>
          <circle cx="70" cy="74" r="26" fill="#C7D0D2" stroke="#365B45" stroke-width="2.2"/>
          <circle cx="59" cy="70" r="2.6" fill="#365B45"/><circle cx="81" cy="70" r="2.6" fill="#365B45"/>
          <ellipse cx="70" cy="78" rx="6" ry="9" fill="#46534B"/>
          <path d="M66 90 Q70 93 74 90" fill="none" stroke="#365B45" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;
      case 'tree':
        return getPineStageSVG(4);
      case 'earth':
      default:
        return getEarthCharacterSVG(130, 'cheer');
    }
  }

  /* =========================================================
   * 2. VERIFIED KNOWLEDGE BASE (Items, Materials, Missions)
   * ========================================================= */
  // Verified CO2 factors based on public Korean environmental guidelines:
  // - 무색 페트병: 1.2 kgCO2/kg * 0.030kg = 0.036 kgCO2/ea
  // - 알루미늄 캔: 9.2 kgCO2/kg * 0.015kg = 0.138 kgCO2/ea
  // - 유리병: 0.3 kgCO2/kg * 0.250kg = 0.075 kgCO2/ea
  // Other items have co2PerUnit: null so we NEVER invent unverified values.
  const ITEMS_DB = [
    {
      id: 'pet-clear',
      name: '투명 페트병',
      aliases: ['페트병', '생수병', '음료수병', '물병', '무색페트병', 'pet', '플라스틱병'],
      category: '투명페트병',
      material: '무색 PET',
      recycleType: 'recycle',
      badgeText: '투명페트병 전용배출',
      popular: true,
      confusing: false,
      co2PerKg: 1.2,
      defaultWeightG: 30,
      co2PerUnit: 0.036,
      unitWeightDesc: '표준 30g/개 × 1.2 kgCO₂eq/kg',
      co2Source: '환경부·포장재 폐기물 재활용 온실가스 감축 계수 참고',
      recycling: {
        method: '내용물을 완전히 비우고 라벨을 제거한 뒤, 발로 밟아 찌그러뜨려 뚜껑을 닫아 투명페트병 전용 수거함에 배출합니다.',
        rinse: '남은 음료나 이물질이 남지 않도록 깨끗한 물로 1~2회 가볍게 헹군 뒤 물기를 털어주세요.',
        parts: '비닐 라벨은 절취선을 따라 떼어 비닐류로 배출하고, 뚜껑과 목 부분 링(고리)은 재활용 선별 과정에서 분리되므로 뚜껑을 닫아 배출해도 됩니다.',
        isTrash: '재활용 가능 (투명페트병 별도 분리배출 대상)',
        caution: '유색 페트병(초록·갈색 등)이나 일회용 테이크아웃 컵은 일반 플라스틱류로 배출해야 하며 투명페트병 수거함에 섞으면 안 됩니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'pet-waterer',
          title: '저면관수 미니 화분',
          difficulty: '쉬움 · 10분',
          materials: '가위, 면끈 또는 부직포, 흙과 식물',
          steps: ['씻어 말린 페트병의 중간 높이를 가로로 잘라 위아래를 나눕니다.', '뚜껑에 작은 구멍을 뚫어 면끈을 끼운 뒤 윗부분을 뒤집어 꽂습니다.', '아랫부분에 물을 채우고 윗부분에 흙과 식물을 심으면 수분이 올라갑니다.']
        },
        {
          id: 'pet-sauce-caddy',
          title: '냉장고 튜브·소스 세움 정리함',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위, 마스킹 테이프',
          steps: ['페트병 윗부분을 잘라내어 몸통만 남깁니다.', '날카로운 절단면을 마스킹 테이프로 한 바퀴 감싸 손을 보호합니다.', '잘 넘어지는 양념 튜브나 작은 병을 세워 냉장고 문 선반에 넣습니다.']
        },
        {
          id: 'pet-travel-case',
          title: '여행용 방수 원통 보관통',
          difficulty: '쉬움 · 5분',
          materials: '가위 (같은 크기의 빈 페트병 1개 더 필요)',
          steps: ['두 페트병의 아랫부분을 서로 다른 길이로 자릅니다.', '약간 짧은 쪽 입구에 가위집을 살짝 내어 안쪽으로 살짝 구부립니다.', '긴 쪽 뚜껑처럼 끼워 여행 시 젖기 쉬운 화장솜이나 브러시를 담습니다.']
        },
        {
          id: 'pet-funnel-scoop',
          title: '리필용 깔때기 및 원예 스쿱',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['완전히 마른 페트병의 병 목 부분을 사선으로 잘라 리필용 깔때기로 씁니다.', '남은 아래 몸통 앞쪽을 둥글게 파내면 화분 흙이나 사료를 푸는 스쿱이 됩니다.']
        },
        {
          id: 'pet-drip-irrigator',
          title: '외출 시 화분 점적 물주기 장치',
          difficulty: '매우 쉬움 · 3분',
          materials: '이쑤시개 또는 송곳',
          steps: ['뚜껑 가운데에 바늘 크기 구멍을 1~2개 뚫고 병에 물을 가득 채웁니다.', '페트병 바닥에도 공기 구멍을 작게 내고 흙에 거꾸로 깊숙이 꽂습니다.', '장기간 외출 시 흙 속으로 물이 천천히 스며들어 식물이 마르지 않습니다.']
        },
        {
          id: 'pet-bag-seal',
          title: '개봉한 봉지 밀봉 마개',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['페트병의 나사산이 있는 윗목 부분만 5cm 길이로 깔끔히 잘라냅니다.', '곡물이나 과자 봉지 입구를 둥글게 말아 자른 병목 안쪽으로 통과시킵니다.', '봉지 끝을 병목 바깥으로 뒤집어 펼친 뒤 뚜껑을 돌리면 공기가 차단됩니다.']
        },
        {
          id: 'pet-sponge-drain',
          title: '싱크대 수세미 물빠짐 거치대',
          difficulty: '쉬움 · 5분',
          materials: '가위, 송곳',
          steps: ['페트병 아랫부분을 수세미 높이에 맞춰 자르고 바닥에 물빠짐 구멍을 뚫습니다.', '뒤쪽 면만 윗부분으로 길게 남겨 걸이 구멍을 뚫어 수도꼭지에 겁니다.', '젖은 수세미와 비누를 올려 물기가 고이지 않고 위생적으로 마르게 합니다.']
        },
        {
          id: 'pet-umbrella-catcher',
          title: '현관 젖은 우산 물받이 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['2L 큰 페트병의 목 좁은 윗부분을 잘라내어 깊은 원통을 만듭니다.', '절단면을 접거나 테이프로 감싼 뒤 현관 구석에 세워 둡니다.', '비 온 날 젖은 장우산 끝을 넣어두면 현관 바닥 흙탕물 고임을 막습니다.']
        },
        {
          id: 'pet-cable-spool',
          title: '긴 전선·줄 보관 보호 케이스',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['페트병 옆면을 세로로 길게 한 줄 절개합니다.', '남은 크리스마스 전구나 멀티탭 전선을 돌돌 말아 절개 틈으로 밀어 넣습니다.', '외부가 투명해 내용물을 바로 확인하면서 엉킴 없이 보관합니다.']
        },
        {
          id: 'pet-cloche-cover',
          title: '모종 보온·해충 방지 미니 온실 덮개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['투명 페트병 바닥을 둥글게 잘라내어 바람길 없는 종 모양 덮개를 만듭니다.', '새싹이 튼 화분 위에 덮어두고 낮에는 뚜껑을 열어 환기합니다.', '쌀쌀한 밤 냉해와 날벌레 접근을 막아 어린 식물을 보호합니다.']
        },
        {
          id: 'pet-egg-separator',
          title: '달걀 노른자·흰자 분리 흡입기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 씻어 말린 빈 페트병 입구를 깨놓은 달걀 노른자 바로 위에 댑니다.', '페트병 배를 살짝 눌렀다가 놓으면 압력 차이로 노른자만 쏙 빨려 올라옵니다.', '다른 그릇 위로 옮겨 병을 한 번 더 눌러 노른자를 떨어뜨립니다.']
        },
        {
          id: 'pet-citrus-juicer',
          title: '야외·간이 레몬·오렌지 착즙기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['단단하고 입체적인 꽃무늬 모양의 탄산 페트병 바닥을 깨끗이 씻습니다.', '반으로 자른 과일 단면을 뒤집은 페트병 바닥 돌기에 대고 돌리며 짭니다.', '도구 없이도 즙이 쉽게 빠져나와 바로 요리에 활용할 수 있습니다.']
        },
        {
          id: 'pet-grain-dispenser',
          title: '뚜껑으로 바로 따르는 잡곡 보관통',
          difficulty: '매우 쉬움 · 2분',
          materials: '깔때기(또는 종이 말개)',
          steps: ['물기를 완전히 말린 페트병에 보리, 현미, 콩 같은 마른 잡곡을 채웁니다.', '원래 뚜껑을 닫아 벌레와 습기를 완벽히 막아 둡니다.', '요리할 때는 뚜껑만 열어 계량컵에 필요한 만큼 깔끔히 부어 씁니다.']
        },
        {
          id: 'pet-spray-head-fit',
          title: '분무기 헤드 호환 대용량 물뿌리개',
          difficulty: '매우 쉬움 · 2분',
          materials: '기존에 쓰던 분무기 헤드',
          steps: ['고장 나지 않고 남은 일반 분무기 헤드를 씻은 페트병 입구에 맞춰 돌려 끼웁니다.', '일반 생수·음료 페트병 대부분은 입구 나사 규격이 같아 잘 맞습니다.', '베란다 식물 잎에 물 분사나 청소용 물 뿌리개로 바로 사용합니다.']
        },
        {
          id: 'pet-mini-dustpan',
          title: '창틀·차량 청소용 초소형 쓰레받기',
          difficulty: '쉬움 · 5분',
          materials: '가위, 유성펜',
          steps: ['페트병 옆면 한쪽을 대각선으로 비스듬히 그려 손잡이가 남게 자릅니다.', '바닥과 닿는 끝부분을 일자로 평평하게 다듬습니다.', '책상 지우개 가루나 흙이 쏟아졌을 때 좁은 틈에 밀어 넣어 쓸어 담습니다.']
        },
        {
          id: 'pet-fly-trap',
          title: '식초·설탕 여름철 날파리 유인 트랩',
          difficulty: '쉬움 · 3분',
          materials: '가위, 식초, 설탕, 주방세제 한 방울',
          steps: ['페트병 상단 1/3 지점을 잘라 아랫통에 식초·설탕물·세제를 1cm 높이로 담습니다.', '잘라낸 윗부분은 뚜껑을 뺀 채 거꾸로 뒤집어 아랫통에 깔때기처럼 끼웁니다.', '냄새에 끌려 들어간 날파리가 위로 빠져나오지 못해 위생적으로 줄어듭니다.']
        },
        {
          id: 'pet-paint-roller-pan',
          title: '소규모 페인트칠·접착제 덜어 쓰기 통',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['페트병을 옆으로 뉘었을 때 윗면 창문만 직사각형으로 크게 도려냅니다.', '입구는 뚜껑으로 막아두고 넓은 배 부분에 수성 페인트나 젯소를 소량 붓습니다.', '붓을 대고 덜어 쓰다가 작업 후 뚜껑을 열어 남은 페인트를 원래 통에 붓습니다.']
        },
        {
          id: 'pet-bracelet-cuff',
          title: '패브릭 감싼 탄탄한 뱅글 팔찌',
          difficulty: '보통 · 15분',
          materials: '가위, 다리미(또는 헤어드라이어), 남은 천이나 리본, 접착제',
          steps: ['매끈한 원통 부분에서 원하는 굵기의 고리를 1.5~2cm 폭으로 잘라냅니다.', '예열한 다리미 바닥에 대고 1~2초 살짝 대면 자른 단면이 안으로 둥글게 말려 부드러워집니다.', '겉면에 자투리 천이나 굵은 실을 돌돌 감아 가벼운 팔찌로 완성합니다.']
        },
        {
          id: 'pet-curtain-tie',
          title: '투명 커튼·화분 고정 링 고리',
          difficulty: '쉬움 · 5분',
          materials: '가위, 마스킹 테이프',
          steps: ['몸통을 폭 2cm 링 모양으로 자르고 한 군데만 사선으로 끊어 C자 고리를 만듭니다.', '절단면을 마스킹 테이프로 감아 옷감이 상하지 않게 보호합니다.', '커튼이나 샤워 커튼을 봉에 걸거나 가방 손잡이를 벽에 거는 고리로 씁니다.']
        },
        {
          id: 'pet-broom-bristles',
          title: '야외 현관·베란다 솔 빗자루 만들기',
          difficulty: '보통 · 20분',
          materials: '큰 페트병 2개, 가위, 나무 막대, 테이프 또는 철사',
          steps: ['페트병 아랫부분을 잘라낸 뒤 몸통을 0.5cm 간격으로 병 목 근처까지 길게 가위질합니다.', '두 번째 페트병의 상단만 덮개처럼 겹쳐 씌워 술이 흩어지지 않게 고정합니다.', '병 목에 튼튼한 막대를 끼워 못이나 테이프로 고정하면 거친 마당·현관 빗자루가 됩니다.']
        },
        {
          id: 'pet-shoe-tree',
          title: '장화·부츠 목 구겨짐 방지 지지대',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 말려 뚜껑을 닫은 500ml~1.5L 페트병 두 개를 준비합니다.', '장화나 롱부츠 목 안쪽에 하나씩 세워 넣습니다.', '신발장 안에서 가죽 목이 꺾여 주름지는 현상을 비용 없이 막아 줍니다.']
        },
        {
          id: 'pet-door-wedge',
          title: '투명 현관·방문 고정 모래 추',
          difficulty: '쉬움 · 5분',
          materials: '모래·자갈 또는 못 쓰는 동전·쌀',
          steps: ['2L 큰 페트병 안에 마른 자갈이나 모래를 2/3 이상 채워 묵직하게 만듭니다.', '뚜껑을 꽉 잠그고 원한다면 자투리 천으로 겉을 한 번 둘러 줍니다.', '창문을 열었을 때 방문이 쾅 닫히지 않게 받쳐두는 문 고정대로 씁니다.']
        },
        {
          id: 'pet-herb-hydro',
          title: '대파·바질 물꽂이 수경재배 통',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위, 뿌리 남은 대파 또는 허브 줄기',
          steps: ['페트병 상단 1/3을 자르고 아랫통에 물을 채웁니다.', '뿌리가 닿을 만큼 물 높이를 맞추고 자른 윗부분 없이 그대로 세워둡니다.', '투명해서 물 탁함을 바로 확인해 갈아주며 주방 창가에서 다시 키워 먹습니다.']
        },
        {
          id: 'pet-ice-block',
          title: '아이스박스용 대용량 재사용 얼음통',
          difficulty: '매우 쉬움 · 1분(냉동 별도)',
          materials: '추가 준비물 없음',
          steps: ['깨끗한 페트병에 물을 80% 정도만 채워 얼었을 때 팽창할 여유를 둡니다.', '뚜껑을 닫아 냉동실에 눕혀 얼린 뒤 캠핑이나 야외 나들이 아이스박스에 넣습니다.', '다 녹은 뒤에도 물이 새지 않고 다시 얼려 여러 계절 반복 사용합니다.']
        },
        {
          id: 'pet-coin-bank',
          title: '목표 저축 확인용 투명 저금통',
          difficulty: '쉬움 · 5분',
          materials: '커터칼, 마스킹 테이프',
          steps: ['페트병 측면 상단에 동전·지폐가 들어갈 만한 틈을 커터칼로 좁게 냅니다.', '입구 주변을 테이프로 감싸 손이 베이지 않게 마감하고 뚜껑은 테이프로 봉합니다.', '얼마나 모였는지 눈으로 보며 모으다가 가득 차면 뚜껑만 돌려 쉽게 꺼냅니다.']
        },
        {
          id: 'pet-pipe-elbow',
          title: '배란다·물건 정리용 투명 방수 파이프',
          difficulty: '매우 쉬움 · 5분',
          materials: '커터칼',
          steps: ['양끝(목 부분과 바닥)을 모두 잘라 양쪽이 뚫린 단단한 투명 원통을 만듭니다.', '돌돌 만 도화지, 포스터, 돗자리 모서리 등에 씌워 구겨짐을 막습니다.', '길이가 더 필요하면 두 개의 원통을 테이프로 이어 붙여 사용합니다.']
        },
        {
          id: 'pet-garden-tag',
          title: '물에 젖지 않는 화분 이름표 막대',
          difficulty: '쉬움 · 5분',
          materials: '가위, 유성펜',
          steps: ['투명 페트병의 매끈한 벽면을 길이 12cm, 폭 2cm의 뾰족한 막대 모양으로 자릅니다.', '넓은 윗면에 유성펜으로 식물 이름과 분갈이 날짜를 적습니다.', '종이 이름표와 달리 흙에 꽂고 물을 주어도 번지거나 찢어지지 않습니다.']
        },
        {
          id: 'pet-car-trash',
          title: '차량 컵홀더 맞춤 미니 휴지통',
          difficulty: '쉬움 · 5분',
          materials: '가위, 마스킹 테이프',
          steps: ['500ml 페트병 윗부분을 자르고 가장자리를 테이프로 깔끔하게 감쌉니다.', '자동차 컵홀더에 그대로 꽂아 영수증이나 작은 사탕 껍질 전용 통으로 씁니다.', '가득 차면 통째로 비우고 헹군 뒤 다시 꽂아 차 안을 깔끔히 유지합니다.']
        },
        {
          id: 'pet-bowling-game',
          title: '아이와 즐기는 실내 볼링 핀 놀이',
          difficulty: '매우 쉬움 · 5분',
          materials: '빈 페트병 6~10개, 양말 뭉치 또는 작은 공',
          steps: ['같은 크기의 빈 페트병 바닥에 물을 2cm 정도만 넣어 쉽게 넘어지지 않게 균형을 맞춥니다.', '복도에 삼각형 모양으로 세워 두고 돌돌 만 양말 공을 굴려 넘어뜨립니다.', '놀이가 끝난 뒤에는 내용물을 비우고 정상 분리배출할 수 있습니다.']
        },
        {
          id: 'pet-drip-tray',
          title: '세탁세제·올리브오일 병 밑 기름받이',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['넓은 페트병 아랫부분을 3~4cm 높이로 낮게 자릅니다.', '가장자리를 매끈하게 다듬어 세탁세제나 식용유 병 바닥 아래에 받쳐 둡니다.', '벽을 타고 흐르는 끈적한 잔여물이 선반에 묻지 않고 통만 헹구어 쓸 수 있습니다.']
        }
      ]
    },
    {
      id: 'glass-bottle',
      name: '유리병',
      aliases: ['음료병', '소스병', '잼병', '소주병', '맥주병', '와인병', 'glass'],
      category: '유리류',
      material: '유리',
      recycleType: 'recycle',
      badgeText: '유리병류 분리배출',
      popular: true,
      confusing: false,
      co2PerKg: 0.3,
      defaultWeightG: 250,
      co2PerUnit: 0.075,
      unitWeightDesc: '표준 250g/개 × 0.3 kgCO₂eq/kg',
      co2Source: '환경부·포장재 폐기물 재활용 온실가스 감축 계수 참고',
      recycling: {
        method: '병뚜껑을 제거하고 내용물을 비워 물로 헹군 뒤 유리병 수거함에 깨지지 않게 배출합니다. 소주·맥주병 등 빈용기보증금 대상 병은 소매점에 반환할 수 있습니다.',
        rinse: '잼·소스 등 끈적한 내용물은 따뜻한 물과 소량의 세제로 헹구어 잔여물을 제거해 주세요.',
        parts: '금속·플라스틱 뚜껑은 각각 캔/플라스틱류로 분리하고, 종이 라벨은 젖지 않게 가능한 만큼 제거합니다.',
        isTrash: '재활용 가능 (단, 깨진 유리·거울·도자기는 일반쓰레기)',
        caution: '깨진 유리는 신문지 등으로 감싸 특수규격마대나 종량제봉투에 배출해야 하며, 내열유리(전자레인지용)와 일반 유리병은 섞이면 안 됩니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'glass-vase',
          title: '라벨 뗀 투명 꽃병(화병)',
          difficulty: '매우 쉬움 · 10분',
          materials: '마끈 또는 리본, 따뜻한 물과 베이킹소다(라벨 제거용)',
          steps: ['따뜻한 물에 병을 20분 담가 라벨과 끈적한 접착제를 깨끗이 닦아냅니다.', '병 목에 마끈을 감아 포인트를 준 뒤 계절 꽃이나 초록 가지를 꽂아 둡니다.']
        },
        {
          id: 'glass-pantry-jar',
          title: '건식품·작은 소품 밀폐 보관함',
          difficulty: '쉬움 · 10분',
          materials: '열탕 소독용 냄비',
          steps: ['찬물부터 유리병을 넣고 천천히 끓여 열탕 소독한 뒤 물기를 완전히 말립니다.', '뚜껑을 닫아 잡곡, 티백, 또는 단추·머리끈처럼 흩어지는 소품을 습기 없이 보관합니다.']
        },
        {
          id: 'glass-mood-lamp',
          title: '와이어 LED 테이블 무드등',
          difficulty: '쉬움 · 5분',
          materials: '건전지형 와이어 LED 전구',
          steps: ['내부에 물기가 전혀 없도록 바짝 말린 유리병을 준비합니다.', '건전지 스위치를 바깥쪽 뚜껑에 두고 LED 전구 줄을 병 안에 둥글게 넣어 켭니다.']
        },
        {
          id: 'glass-coldbrew-oil',
          title: '수제 피클·허브 오일 전용 병',
          difficulty: '쉬움 · 10분',
          materials: '식초·소금물 또는 식용 오일, 허브',
          steps: ['열탕 소독해 말린 넓은 입구 유리병에 손질한 채소와 피클물을 붓습니다.', '냄새나 색 배임 없이 유리 자체로 위생적으로 냉장 숙성·보관할 수 있습니다.']
        },
        {
          id: 'glass-cutting-prop',
          title: '몬스테라·스킨답서스 물꽂이 번식병',
          difficulty: '매우 쉬움 · 3분',
          materials: '실내 식물 잎줄기',
          steps: ['목이 적당히 좁은 음료 유리병에 실온 수돗물을 2/3 높이로 채웁니다.', '식물 마디가 물에 잠기게 꽂고 일주일에 한 번 새 물로 갈아 뿌리를 내립니다.']
        },
        {
          id: 'glass-refill-station',
          title: '제로웨이스트 숍 리필 전용 용기',
          difficulty: '매우 쉬움 · 2분',
          materials: '장바구니',
          steps: ['깨끗이 씻어 완전히 말린 유리병과 뚜껑 무게를 미리 메모해 둡니다.', '지역 리필 매장에 가져가 세제, 샴푸, 향신료 등을 포장 쓰레기 없이 담아 옵니다.']
        },
        {
          id: 'glass-overnight-oat',
          title: '오버나이트 오트밀·레이어드 샐러드 병',
          difficulty: '매우 쉬움 · 5분',
          materials: '추가 준비물 없음',
          steps: ['입구가 넓은 잼 병 바닥에 드레싱을 넣고 단단한 채소부터 순서대로 쌓습니다.', '뚜껑을 닫아 냉장 보관했다가 출근·피크닉 시 통째로 들고 나가 먹습니다.']
        },
        {
          id: 'glass-dressing-shaker',
          title: '수제 샐러드 드레싱 셰이커',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['밀폐 뚜껑이 있는 작은 유리병에 오일, 식초, 레몬즙, 머스타드를 넣습니다.', '뚜껑을 꽉 닫고 힘껏 흔들어 별도 거품기 없이 균일하게 섞습니다.', '먹고 남은 드레싱은 병 그대로 냉장고에 보관했다가 다시 흔들어 씁니다.']
        },
        {
          id: 'glass-terrarium',
          title: '뚜껑 닫는 이끼 미니 테라리움',
          difficulty: '보통 · 20분',
          materials: '자갈, 숯 조금, 배양토, 작은 이끼',
          steps: ['넓은 투명 유리병 맨 아래에 작은 자갈과 숯을 2cm 깔아 배수층을 만듭니다.', '위에 촉촉한 배양토와 이끼를 얹고 분무기로 살짝 적신 뒤 뚜껑을 닫습니다.', '유리 벽면의 물순환으로 자주 물을 주지 않아도 실내 작은 숲을 감상합니다.']
        },
        {
          id: 'glass-soap-pump',
          title: '액체 세제·손세정제 디스펜서 개조',
          difficulty: '보통 · 15분',
          materials: '못 쓰는 펌프 헤드, 드릴 또는 튼튼한 송곳(금속 뚜껑용), 방수 본드',
          steps: ['금속 유리병 뚜껑 중앙에 펌프 목이 들어갈 크기로 조심히 구멍을 냅니다.', '펌프 호스 길이를 병 깊이에 맞게 자르고 구멍에 끼운 뒤 안팎을 접착제로 고정합니다.', '리필 세제를 채우면 플라스틱 병보다 튼튼하고 무거운 유리 디스펜서가 됩니다.']
        },
        {
          id: 'glass-double-boiler',
          title: '버터·초콜릿 중탕 전용 용기',
          difficulty: '쉬움 · 5분',
          materials: '물 담은 냄비',
          steps: ['두꺼운 내열성 유리병(또는 튼튼한 잼병)에 꺾은 초콜릿이나 버터를 넣습니다.', '미지근한 물이 담긴 냄비에 병을 세우고 약한 불로 천천히 녹여 사용합니다.', '사용 후 잔여 기름기를 키친타월로 닦고 씻어 설거지를 간편하게 합니다.']
        },
        {
          id: 'glass-scent-diffuser',
          title: '천연 디퓨저 유리병',
          difficulty: '쉬움 · 5분',
          materials: '디퓨저 베이스, 아로마 오일, 우드 스틱(또는 나무젓가락)',
          steps: ['목이 좁은 투명 소스병·와인병에 소독용 에탄올과 좋아하는 아로마 오일을 섞어 담습니다.', '입구에 우드 스틱 3~4개를 꽂으면 오일이 모세관 현상으로 올라오며 향이 퍼집니다.', '리필액만 채워 플라스틱 병 없이 계속 사용합니다.']
        },
        {
          id: 'glass-candle-wind',
          title: '티라이트 방풍 유리 홀더',
          difficulty: '매우 쉬움 · 2분',
          materials: '티라이트 초(또는 LED 초), 집게',
          steps: ['넓은 유리병 바닥에 조약돌이나 굵은 소금을 살짝 깔아 초가 흔들리지 않게 합니다.', '집게를 이용해 바닥에 티라이트 초를 내려놓으면 바람이 불어도 불이 꺼지지 않습니다.']
        },
        {
          id: 'glass-hot-wrap',
          title: '천으로 감싼 간이 온찜질 병',
          difficulty: '쉬움 · 5분',
          materials: '두꺼운 수건, 따뜻한 물 (끓는 물 바로 사용 금지)',
          steps: ['깨지지 않도록 60℃ 이하의 미지근하고 따뜻한 물을 튼튼한 병에 2/3만 담습니다.', '뚜껑이 새지 않는지 확인한 뒤 두꺼운 수건으로 병을 여러 겹 감싸 묶습니다.', '배나 손발이 찰 때 안고 있으면 온기가 오래 유지됩니다.']
        },
        {
          id: 'glass-brush-rinse',
          title: '미술 붓 세척 및 수직 건조 컵',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['무게 중심이 낮은 유리병에 물을 담아 물감 붓을 헹구는 붓통으로 씁니다.', '유리병 자체가 묵직해 굵은 붓 여러 개를 세워도 쉽게 쓰러지지 않습니다.']
        },
        {
          id: 'glass-sourdough',
          title: '천연 발효종·수제 요구르트 배양병',
          difficulty: '보통 · 10분',
          materials: '고무줄, 거즈 또는 뚜껑',
          steps: ['열탕 소독한 투명 유리병에 밀가루와 물(또는 우유와 종균)을 넣고 잘 섞습니다.', '현재 높이 위치에 고무줄을 끼워 발효 부풀기 정도를 투명하게 관찰합니다.']
        },
        {
          id: 'glass-snow-globe',
          title: '기념 피규어 넣은 스노우볼 만들기',
          difficulty: '보통 · 20분',
          materials: '방수 접착제, 글리세린(약국 구입 가능), 작은 플라스틱 피규어, 반짝이',
          steps: ['뚜껑 안쪽에 작은 방수 피규어를 방수 접착제로 튼튼히 붙이고 하루 말립니다.', '병에 물과 글리세린을 7:3으로 섞고 반짝이를 조금 넣어 가득 채웁니다.', '뚜껑을 꽉 닫아 뒤집어 주면 반짝이가 천천히 내려앉는 장식이 됩니다.']
        },
        {
          id: 'glass-sewing-pin',
          title: '뚜껑에 바늘꽂이 붙인 반짇고리 병',
          difficulty: '보통 · 15분',
          materials: '자투리 천, 솜, 글루건 또는 접착제',
          steps: ['작은 천 조각 안에 솜을 뭉쳐 넣고 시침질로 동그란 쿠션을 만듭니다.', '유리병 뚜껑 윗면에 솜 쿠션을 단단히 붙여 바늘·시침핀 꽂이로 씁니다.', '유리병 안쪽에는 실타래, 단추, 가위를 넣어 한 세트로 보관합니다.']
        },
        {
          id: 'glass-match-holder',
          title: '라이터·성냥 보관 및 마찰 캔들 통',
          difficulty: '쉬움 · 5분',
          materials: '성냥갑 옆면 사포 조각, 접착제',
          steps: ['다 쓴 성냥갑 옆면의 마찰지를 잘라 유리병 뚜껑 안쪽이나 옆면에 붙입니다.', '병 안에 성냥을 담아 습기로 눅눅해지는 것을 막고 필요할 때 바로 꺼내 씁니다.']
        },
        {
          id: 'glass-spice-grinder',
          title: '병 속 방습 실리카겔 넣은 향신료·차 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '식품용 방습제(김 포장 등에 들어 있는 새 제품)',
          steps: ['작은 양념·약병을 완전히 말린 뒤 후추, 말린 허브, 찻잎을 옮겨 담습니다.', '유리 재질이 공기와 냄새 투과를 막아 플라스틱 통보다 향이 오래 유지됩니다.']
        },
        {
          id: 'glass-rain-gauge',
          title: '베란다·옥상 강우량 측정 컵',
          difficulty: '매우 쉬움 · 5분',
          materials: '자, 유성펜',
          steps: ['벽면이 아래부터 위까지 일자로 곧은 투명 유리병을 준비합니다.', '바닥에서부터 1cm 간격으로 자를 대고 유성펜으로 눈금을 표시합니다.', '비 오는 날 비가 직접 맞는 난간·마당에 두고 빗물 양을 관찰합니다.']
        },
        {
          id: 'glass-rolling-pin',
          title: '원통 유리병 임시 밀대 활용',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['굴곡 없이 매끈한 긴 음료·와인 유리병을 깨끗이 씻어 뚜껑을 닫습니다.', '반죽이나 호떡, 만두피를 밀 때 밀대 대신 사용하면 묵직해 잘 밀립니다.', '사용 전 물기를 닦고 밀가루를 살짝 묻히면 반죽이 들러붙지 않습니다.']
        },
        {
          id: 'glass-bookend',
          title: '모래·자갈 채운 책꽂이 북엔드',
          difficulty: '쉬움 · 10분',
          materials: '마른 모래 또는 색 자갈',
          steps: ['네모나거나 묵직한 유리병 안에 자갈·모래·조개껍데기를 가득 채웁니다.', '뚜껑을 닫아 책장 맨 끝 책들 옆에 세워두면 무너짐을 막는 북엔드가 됩니다.']
        },
        {
          id: 'glass-tea-steep',
          title: '냉침 보리차·허브티 전용 물병',
          difficulty: '매우 쉬움 · 3분',
          materials: '티백 또는 찻잎 거름망',
          steps: ['뚜껑 입구가 넓은 1L 주스 유리병에 찬물과 보리차·루이보스 티백을 넣습니다.', '냉장고에서 하룻밤 냉침해 마시면 플라스틱 물병 미세스크래치 걱정이 없습니다.']
        },
        {
          id: 'glass-sprout-jar',
          title: '청경채·숙주·무순 새싹 채소 키우기',
          difficulty: '보통 · 10분',
          materials: '양파망 또는 거즈, 고무줄, 새싹 씨앗',
          steps: ['유리병에 씨앗을 반나절 불린 뒤 입구를 거즈와 고무줄로 덮고 물을 비웁니다.', '하루 두 번 거즈 채로 물을 채워 헹구고 다시 45도 기울여 물기를 뺍니다.', '어두운 천을 덮어두면 4~5일 만에 아삭한 새싹 채소를 수확합니다.']
        },
        {
          id: 'glass-oil-grease-jar',
          title: '튀김 후 식은 폐식용유 모아두기 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '거름망 또는 키친타월',
          steps: ['요리 후 기름이 완전히 식으면 뚜껑 있는 유리병에 모아 둡니다.', '싱크대 하수구로 절대 흘려보내지 않고 가득 차면 아파트 폐식용유 수거함에 붓습니다.']
        },
        {
          id: 'glass-coffee-beans',
          title: '햇빛 가린 갈색 병 원두·건차 보관함',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['갈색이나 어두운 색상의 비타민·음료 유리병을 깨끗이 세척·건조합니다.', '자외선을 차단해 주는 어두운 병 안에 소분한 커피 원두나 말린 찻잎을 보관합니다.']
        },
        {
          id: 'glass-string-dispenser',
          title: '구멍 뚫은 뚜껑의 마끈·노끈 풀기 통',
          difficulty: '쉬움 · 5분',
          materials: '송곳 또는 못, 마끈 뭉치',
          steps: ['금속 뚜껑 가운데에 작은 구멍을 뚫어 안쪽 날카로운 면을 눌러 줍니다.', '병 안에 마끈이나 실타래를 넣고 끝 실만 구멍으로 빼내어 뚜껑을 닫습니다.', '끈이 엉키거나 굴러다니지 않고 필요한 길이만 당겨 쓸 수 있습니다.']
        },
        {
          id: 'glass-deodorizer-open',
          title: '커피찌꺼기·베이킹소다 탈취제 통',
          difficulty: '매우 쉬움 · 5분',
          materials: '말린 커피찌꺼기(또는 베이킹소다), 얇은 종이 또는 거즈, 고무줄',
          steps: ['유리병 안에 바싹 말린 원두 찌꺼기나 베이킹소다를 절반 정도 담습니다.', '입구를 얇은 천이나 키친타월로 덮고 고무줄로 고정합니다.', '신발장이나 냉장고 구석에 세워 두면 쏟을 걱정 없이 냄새를 잡아 줍니다.']
        },
        {
          id: 'glass-bath-salt',
          title: '수제 입욕 소금·스크럽 보관 병',
          difficulty: '쉬움 · 5분',
          materials: '굵은 소금, 커피 찌꺼기 또는 코코넛 오일 조금',
          steps: ['소독한 유리병에 굵은 천일염과 아로마 오일 몇 방울(또는 설탕+오일)을 섞어 담습니다.', '욕실 습기에 녹지 않도록 뚜껑을 꼭 닫아 두고 발·손 스크럽으로 꺼내 씁니다.']
        }
      ]
    },
    {
      id: 'aluminum-can',
      name: '알루미늄 캔',
      aliases: ['음료캔', '맥주캔', '콜라캔', '캔', '통조림캔', 'can'],
      category: '캔류',
      material: '알루미늄/철',
      recycleType: 'recycle',
      badgeText: '캔류 분리배출',
      popular: true,
      confusing: false,
      co2PerKg: 9.2,
      defaultWeightG: 15,
      co2PerUnit: 0.138,
      unitWeightDesc: '표준 15g/개 × 9.2 kgCO₂eq/kg',
      co2Source: '환경부·포장재 폐기물 재활용 온실가스 감축 계수 참고',
      recycling: {
        method: '내용물을 비우고 물로 헹군 뒤, 발로 밟거나 손으로 가볍게 찌그러뜨려 캔류 수거함에 배출합니다.',
        rinse: '당분이나 기름기가 남지 않도록 물로 1~2회 헹구고 물기를 비워주세요.',
        parts: '플라스틱 뚜껑이나 비닐 포장재 등 다른 재질은 반드시 분리하여 각각 배출합니다.',
        isTrash: '재활용 가능 (캔·고철류)',
        caution: '캔 안에 담배꽁초나 일반 쓰레기를 넣으면 재활용이 어렵습니다. 통조림 캔 뚜껑 날카로운 단면에 주의하세요.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'can-pencil-holder',
          title: '빈티지 연필·수저 세움 꽂이',
          difficulty: '보통 · 15분',
          materials: '마스킹 테이프 또는 패브릭 테이프',
          steps: ['통조림 캔 윗부분 테두리에 날카로운 돌기가 없는지 손으로 만져 확인하고 눌러 줍니다.', '입구 테두리를 테이프로 한 바퀴 감싸 안전하게 마감합니다.', '책상 필기구나 주방 조리도구 꽂이로 세워 씁니다.']
        },
        {
          id: 'can-succulent-pot',
          title: '배수 구멍 뚫은 미니 다육 화분',
          difficulty: '보통 · 15분',
          materials: '송곳과 망치, 마사토·배양토',
          steps: ['캔 바닥 면에 망치와 못(또는 튼튼한 송곳)으로 배수 구멍을 3~4개 뚫습니다.', '입구 날카로움을 테이프로 감싼 뒤 바닥에 마사토를 깔아 작은 다육이를 심습니다.']
        },
        {
          id: 'can-lantern',
          title: '구멍 무늬 LED 티라이트 랜턴',
          difficulty: '보통 · 20분',
          materials: '물(얼음 만들기), 망치와 못, LED 티라이트 초',
          steps: ['캔에 물을 가득 담아 냉동실에서 얼려 못질 시 찌그러짐을 방지합니다.', '얼린 캔 겉면에 못과 망치로 별이나 점 무늬 구멍을 뚫어 줍니다.', '얼음을 녹여 바짝 말린 뒤 LED 티라이트 초를 넣어 은은한 캠핑·테라스 무드등으로 씁니다.']
        },
        {
          id: 'can-tool-organizer',
          title: '단차 있는 원예·작업 공구 거치대',
          difficulty: '쉬움 · 10분',
          materials: '높이가 다른 캔 2~3개, 테이프 또는 케이블타이',
          steps: ['크기와 높이가 다른 빈 캔들의 입구를 안전하게 테이프로 마감합니다.', '테이프나 케이블타이로 캔들을 한 묶음으로 단단히 고정합니다.', '높은 캔에는 긴 자나 톱을, 낮은 캔에는 가위와 드라이버를 분류해 세웁니다.']
        },
        {
          id: 'can-herb-hang',
          title: '울타리·베란다 난간 걸이 화분',
          difficulty: '보통 · 15분',
          materials: '망치와 못, 철사 또는 S자 고리, 배양토',
          steps: ['캔 바닥에 배수 구멍을 내고 윗가장자리 양옆에 철사 걸이용 구멍 두 개를 뚫습니다.', '튼튼한 철사나 마끈을 묶어 베란다 난간 S자 고리에 겁니다.', '바질이나 민트 같은 가벼운 허브를 심어 공중 텃밭으로 활용합니다.']
        },
        {
          id: 'can-paint-cup',
          title: '페인트·바니쉬 소분 작업 컵',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['입구가 깨끗하고 넓은 참치·과일 통조림 캔 안쪽을 바짝 말립니다.', '가구 수리용 페인트나 바니쉬를 소량 덜어 붓칠 작업 용기로 씁니다.', '솔벤트 성분에도 녹지 않아 플라스틱 컵보다 안정적으로 버틸 수 있습니다.']
        },
        {
          id: 'can-cookie-cutter',
          title: '납작한 오픈형 쿠키·주먹밥 틀',
          difficulty: '매우 쉬움 · 5분',
          materials: '캔따개(양쪽 밑면도 따는 경우)',
          steps: ['윗면과 아랫면이 모두 깨끗이 따진 둥근 통조림 캔 테두리를 씻어 말립니다.', '반죽 위나 접시 위에 둥근 틀을 놓고 밥이나 쿠키 반죽을 예쁜 원형으로 찍어 냅니다.', '테두리가 매끄러운 안전 오프너로 딴 캔만 사용하세요.']
        },
        {
          id: 'can-steam-stand',
          title: '찜기·전자레인지 대신 쓰는 냄비 속 찜 받침',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['높이가 같은 넓고 낮은 참치 캔 1~2개의 라벨과 접착제를 완전히 제거합니다.', '큰 냄비 바닥에 물을 붓고 캔을 거꾸로 받침대처럼 놓은 뒤 위에 그릇을 올립니다.', '별도 찜기 삼발이가 없을 때 찌거나 데우는 간이 찜 받침으로 씁니다.']
        },
        {
          id: 'can-wind-chime',
          title: '바람에 울리는 알루미늄 풍경(윈드차임)',
          difficulty: '보통 · 25분',
          materials: '구멍 뚫을 못, 낚싯줄(또는 얇은 실), 나무 막대, 작은 구슬',
          steps: ['길이나 크기가 다른 캔 바닥 가운데에 구멍을 뚫고 줄을 끼워 매듭과 구슬로 고정합니다.', '여러 개의 캔을 간격을 띄워 나뭇가지나 둥근 고리에 매달아 줍니다.', '바람이 불 때 캔들이 서로 부딪히며 가벼운 금속 소리를 내는 베란다 풍경이 됩니다.']
        },
        {
          id: 'can-heat-shield',
          title: '가스레인지·난로 주변 열 차단 반사판',
          difficulty: '보통 · 15분',
          materials: '튼튼한 주방 가위, 면장갑(손 보호용)',
          steps: ['면장갑을 끼고 큰 캔의 위아래 바닥을 잘라낸 뒤 옆면을 일자로 펼쳐 평평한 알루미늄 판으로 만듭니다.', '날카로운 네 모서리를 둥글게 자르고 가장자리를 한 번 접어 다듬습니다.', '작은 캠핑 버너 바람막이나 열기 옆 양념병을 가리는 반사판으로 씁니다.']
        },
        {
          id: 'can-incense-dish',
          title: '얕은 인센스·모기향 재 받침대',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음 (선택: 마른 모래 조금)',
          steps: ['낮고 넓은 참치·연어 캔의 기름기를 세제로 닦아 바짝 말립니다.', '바닥에 모래를 얇게 깔거나 금속 클립을 세워 콘 인센스·모기향 재를 받습니다.', '금속이라 불에 타지 않아 도자기 받침이 없을 때 안전하게 씁니다.']
        },
        {
          id: 'can-desk-weight',
          title: '무거운 모래 채운 종이 문진·도어스톱',
          difficulty: '쉬움 · 10분',
          materials: '자갈·모래, 자투리 천과 테이프',
          steps: ['캔 안에 마른 모래나 작은 자갈을 꽉 채워 무게감을 줍니다.', '입구를 두꺼운 종이와 천으로 감싸고 바닥과 테두리를 테이프로 단단히 봉합니다.', '책상 위 종이가 날리지 않게 누르는 문진으로 활용합니다.']
        },
        {
          id: 'can-hair-tool-stand',
          title: '식히기 필요한 고데기·인두 안전 거치통',
          difficulty: '매우 쉬움 · 3분',
          materials: '마스킹 테이프(입구 마감용)',
          steps: ['뜨거운 고데기나 글루건 팁을 식힐 때 플라스틱 통은 녹을 수 있습니다.', '입구를 다듬은 튼튼한 스틸·알루미늄 캔 안에 꽂아 두면 열 손상 없이 안전하게 식힙니다.']
        },
        {
          id: 'can-sponge-mesh',
          title: '구멍 뚫은 화장실 비누 물빠짐 받침',
          difficulty: '쉬움 · 5분',
          materials: '송곳과 망치',
          steps: ['넓고 낮은 캔 바닥에 물빠짐 구멍을 5~6개 뚫어 줍니다.', '캔 바닥 면을 거꾸로 두거나 얕은 캔 안에 세워서 물이 잘 빠지게 놓습니다.', '작은 비누 조각이나 수세미가 물에 무르지 않고 금방 건조됩니다.']
        },
        {
          id: 'can-utensil-travel',
          title: '피크닉·야외 식기·수저 건조통',
          difficulty: '쉬움 · 10분',
          materials: '송곳, 마스킹 테이프',
          steps: ['긴 통조림 캔 바닥에 물 빠짐 구멍을 3개 뚫고 입구를 테이프로 감쌉니다.', '야외 캠핑 설거지 후 숟가락·젓가락을 꽂아 두면 바닥으로 물기가 쏙 빠집니다.']
        },
        {
          id: 'can-candle-mold',
          title: '소이캔들·밀랍초 리필 제작 용기',
          difficulty: '보통 · 20분',
          materials: '캔들 심지, 나무젓가락, 녹인 잔여 밀랍·소이왁스',
          steps: ['남은 초 조각들을 모아 중탕으로 녹인 뒤, 캔 바닥 중앙에 심지를 고정합니다.', '나무젓가락 사이에 심지를 끼워 캔 입구에 걸치고 녹인 왁스를 붓습니다.', '굳힌 뒤 야외 테라스나 정전 대비 비상용 캔들로 활용합니다.']
        },
        {
          id: 'can-emboss-art',
          title: '알루미늄 양각 부조 공예·장식 태그',
          difficulty: '보통 · 15분',
          materials: '주방 가위, 면장갑, 다 쓴 볼펜, 송곳',
          steps: ['음료 캔을 펼쳐 얇은 알루미늄 시트를 만들고 면장갑을 낀 채 모서리를 둥글게 자릅니다.', '신문지를 여러 겹 깐 위에 올리고 다 쓴 볼펜으로 꾹 눌러 글씨나 나뭇잎 무늬를 새깁니다.', '윗부분에 구멍을 내어 끈을 꿰면 바래지 않는 화분·선물 금속 태그가 됩니다.']
        },
        {
          id: 'can-bird-feeder',
          title: '야생 조류·정원용 모이통',
          difficulty: '보통 · 15분',
          materials: '나무 숟가락(또는 나무막대), 끈, 글루건 또는 철사',
          steps: ['긴 원통 캔을 옆으로 뉘여 바닥 중앙 쪽으로 나무 막대를 붙여 새가 앉을 횃대를 만듭니다.', '캔 양쪽을 마끈으로 감싸 나뭇가지에 수평으로 매달아 줍니다.', '안에 해바라기씨나 조를 조금 넣어두면 정원 새들이 쉬어 갑니다.']
        },
        {
          id: 'can-door-shim',
          title: '헐거운 가구 나사·경첩 보강 심지(Shim)',
          difficulty: '쉬움 · 10분',
          materials: '가위, 장갑',
          steps: ['얇은 알루미늄 음료 캔 조각을 작은 직사각형(1×2cm)으로 여러 겹 접어 자릅니다.', '미닫이문이나 선반 받침이 흔들릴 때 틈새에 알루미늄 조각을 접어 끼웁니다.', '종이 심지와 달리 습기에도 눌리거나 찢어지지 않아 고정이 오래 갑니다.']
        },
        {
          id: 'can-coil-holder',
          title: '뜨개질 실·노끈 풀림 방지 통',
          difficulty: '쉬움 · 5분',
          materials: '마스킹 테이프',
          steps: ['작은 실타래나 마끈 뭉치를 입구를 테이프로 마감한 높은 캔 안에 넣습니다.', '실 끝을 뽑아 쓰면 뜨개질이나 포장 시 실타래가 바닥으로 굴러가지 않습니다.']
        },
        {
          id: 'can-oil-candle',
          title: '정전 대비 식용유 비상 램프 만들기',
          difficulty: '보통 · 15분',
          materials: '식용유, 면 심지(면끈), 알루미늄 캔 조각 또는 금속 클립',
          steps: ['낮은 캔에 식용유를 절반 담고 캔 조각으로 심지를 세울 작은 받침을 접습니다.', '면끈을 기름에 적셔 중앙에 2~3mm만 위로 나오게 세웁니다.', '정전 같은 비상 상황에서 파라핀 연기 적은 간이 조명으로 씁니다(환기 필수).']
        },
        {
          id: 'can-drawer-cups',
          title: '서랍 속 둥근 소형 분리 칸막이',
          difficulty: '매우 쉬움 · 5분',
          materials: '얕고 넓은 참치캔 여러 개, 마스킹 테이프',
          steps: ['낮은 캔들의 테두리를 테이프로 감싼 뒤 깊은 책상 서랍 바닥에 나란히 놓습니다.', '압정, 클립, 건전지, SD카드 같은 자잘한 물건들이 섞이지 않게 구획을 나눕니다.']
        },
        {
          id: 'can-tape-dispenser',
          title: '알루미늄 톱니 테이프 커터 부착',
          difficulty: '보통 · 15분',
          materials: '가위, 면장갑, 빈 화장지 심지(또는 캔 자체)',
          steps: ['음료 캔의 얇은 알루미늄 조각 한 변에 지그재그 톱니 모양을 작게 가위질합니다.', '두꺼운 테이프 롤이나 종이상자 모서리에 단단히 고정합니다.', '칼이나 가위 없이도 종이·마스킹 테이프를 쉽게 끊을 수 있습니다.']
        },
        {
          id: 'can-charcoal-cup',
          title: '화분 배수층·냉장고 숯 탈취 컵',
          difficulty: '매우 쉬움 · 3분',
          materials: '숯 조각(또는 마른 원두찌꺼기), 테이프',
          steps: ['입구를 테이프로 마감한 캔 안에 백탄 숯이나 커피 찌꺼기를 담습니다.', '금속 통이라 습기에 강해 신발장이나 옷장 밑 구석에 세워 탈취제로 씁니다.']
        },
        {
          id: 'can-magnet-board',
          title: '철제 통조림 캔 자석 메모·소품 부착',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음 (소형 자석 활용 시)',
          steps: ['알루미늄이 아닌 자석이 붙는 스틸 통조림 캔은 겉면에도 자석이 붙습니다.', '캔 안에 도구를 넣고 바깥 벽면에 자석 집게나 메모 핀을 붙여 벽걸이처럼 씁니다.']
        },
        {
          id: 'can-alcohol-stove',
          title: '야외·모형 실험용 미니 알코올 버너(화기 주의)',
          difficulty: '어려움 · 25분',
          materials: '빈 알루미늄 음료 캔 2개, 압정, 사포, 가위',
          steps: ['사포로 캔 도장을 벗기고 두 캔의 아랫부분 3cm씩을 잘라 서로 포개어 밀폐합니다.', '테두리에 압정으로 일정 간격의 작은 분사 구멍을 뚫습니다.', '성인 지도 아래 야외 비상 상황이나 과학 원리 학습용 소형 버너로 활용합니다.']
        },
        {
          id: 'can-match-striker-cup',
          title: '캠핑용 성냥·부싯돌 습기 차단 통',
          difficulty: '쉬움 · 5분',
          materials: '실리콘/비닐 덮개 또는 랩+고무줄',
          steps: ['세척해 바짝 말린 캔 안에 성냥과 마찰판을 함께 넣습니다.', '입구를 비닐 뚜껑이나 랩+고무줄로 막으면 찌그러지거나 젖지 않고 야외 보관됩니다.']
        },
        {
          id: 'can-flower-frog',
          title: '꽃다발 줄기 고정 격자 화병',
          difficulty: '매우 쉬움 · 5분',
          materials: '스카치테이프(또는 마스킹 테이프)',
          steps: ['음료·맥주 캔 윗부분 구멍 대신 통조림 캔 입구 위에 테이프를 우물 정(#) 자로 붙입니다.', '물을 2/3 채우고 격자 칸마다 꽃 줄기를 한 송이씩 꽂습니다.', '줄기가 한쪽으로 쏠리지 않아 적은 꽃으로도 풍성하게 꽂을 수 있습니다.']
        },
        {
          id: 'can-sandpaper-sander',
          title: '원통 곡면 사포질 샌딩 블록',
          difficulty: '매우 쉬움 · 3분',
          materials: '사포 조각, 테이프',
          steps: ['단단한 음료 캔 바깥 면에 사포를 한 바퀴 둘러 테이프로 고정합니다.', '목재 의자의 둥근 모서리나 오목한 홈을 다듬을 때 손가락 대신 밀어 줍니다.', '원통 곡률 덕분에 굴곡진 부분을 힘들이지 않고 균일하게 갈 수 있습니다.']
        },
        {
          id: 'can-lid-coaster',
          title: '넓은 통조림 캔 바깥 바닥으로 컵 코스터',
          difficulty: '매우 쉬움 · 2분',
          materials: '자투리 코르크나 펠트(선택)',
          steps: ['둥근 과자·분유·큰 참치 캔의 매끈하고 얕은 바닥 링이나 금속 뚜껑을 씻습니다.', '안쪽에 펠트나 두꺼운 종이 원을 한 장 깔면 시원한 음료 물방울을 받는 코스터가 됩니다.']
        }
      ]
    },
    {
      id: 'plastic-container',
      name: '플라스틱 배달용기',
      aliases: ['배달용기', '반찬통', '일회용용기', '플라스틱용기', '도시락용기', 'pp', 'pe'],
      category: '플라스틱류',
      material: 'PP / PE / PS',
      recycleType: 'recycle',
      badgeText: '플라스틱류 (세척 필수)',
      popular: true,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '용기 크기·재질 편차로 단일 계수 미산정',
      co2Source: null,
      recycling: {
        method: '음식물과 기름기를 깨끗이 씻어낸 뒤 플라스틱류 수거함에 배출합니다. 기름기나 붉은 양념이 지워지지 않으면 일반쓰레기로 버립니다.',
        rinse: '주방세제와 따뜻한 물로 기름기를 제거하고 햇볕에 잠시 말리면 착색과 냄새가 줄어듭니다.',
        parts: '윗면 비닐 실링(접착 필름)은 반드시 완전히 떼어 일반쓰레기(또는 깨끗하면 비닐류)로 분리합니다.',
        isTrash: '깨끗하면 재활용 / 오염·변색이 심하면 일반쓰레기(종량제)',
        caution: '뚜껑에 고무 패킹이 있거나 복합재질이면 분리해 주세요. 투명페트병 전용 수거함에는 넣지 않습니다.',
        source: '한국환경공단·한국소비자원 분리배출 안내'
      },
      reuse: [
        {
          id: 'pcont-drawer',
          title: '서랍 속 모듈형 칸막이 수납함',
          difficulty: '매우 쉬움 · 5분',
          materials: '추가 준비물 없음',
          steps: ['기름기 없이 씻어 말린 크기별 사각 배달용기를 준비합니다.', '서랍 내부 가로·세로 폭에 맞춰 퍼즐처럼 나란히 배치합니다.', '소지품, 케이블, 화장품 등을 구역별로 깔끔하게 분류해 씁니다.']
        },
        {
          id: 'pcont-palette',
          title: '물감·접착제 공예 작업 팔레트',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 말린 얕은 배달용기나 넉넉한 플라스틱 뚜껑을 작업대 위에 놓습니다.', '아크릴 물감, 레진, 목공풀 등 색을 섞거나 소분할 때 사용합니다.', '종이 팔레트와 달리 젖지 않고 말린 물감을 떼어낸 뒤 여러 번 씁니다.']
        },
        {
          id: 'pcont-veggie',
          title: '냉장고 자투리 채소 수분 유지 보관통',
          difficulty: '매우 쉬움 · 3분',
          materials: '키친타월',
          steps: ['뚜껑이 꼭 맞고 깨끗한 PP 표시 용기 바닥에 마른 키친타월을 한 장 깝니다.', '손질하고 남은 대파, 청양고추, 마늘 등을 담아 뚜껑을 닫습니다.', '단, 붉은 양념 착색 용기는 피하고 전자레인지 가열은 하지 않습니다.']
        },
        {
          id: 'pcont-coaster',
          title: '실내 화분 바닥 물받침 트레이',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['화분 지름보다 조금 넓은 투명·흰색 용기 뚜껑이나 얕은 통을 고릅니다.', '베란다나 책상 위 화분 아래에 받쳐 두고 물을 줍니다.', '흙물이 새어 마루나 원목 가구가 상하는 일을 막아 줍니다.']
        },
        {
          id: 'pcont-freezer-flat',
          title: '냉동실 한 끼 소분 및 납작 급속 냉동 용기',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['PP(5번) 표기가 있는 튼튼한 사각 배달용기를 깨끗이 세척합니다.', '먹기 좋게 자른 과일이나 육수·다진 재료를 평평하게 담아 뚜껑을 닫고 얼립니다.', '사각 형태라 냉동실에 차곡차곡 세워 쌓아 공간을 2배로 넓게 씁니다.']
        },
        {
          id: 'pcont-under-sink-tray',
          title: '세제·오일 병 밑 액체 누수 방지 받침',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['높이가 적당히 있는 넉넉한 사각 용기를 싱크대 하부장에 놓습니다.', '그 안에 표백제, 주방세제, 식용유 병을 세워 보관합니다.', '용기 벽면을 타고 흐르는 방울이 장판이나 나무 선반에 스며들지 않습니다.']
        },
        {
          id: 'pcont-sprout-hydro',
          title: '주방 창가 새싹·미세채소 수경 재배함',
          difficulty: '쉬움 · 5분',
          materials: '키친타월 또는 면거즈, 무순·알팔파 씨앗',
          steps: ['넓고 얕은 용기 바닥에 젖은 키친타월을 두 겹 깔고 씨앗을 촘촘히 뿌립니다.', '분무기로 촉촉함을 유지하고 처음 이틀은 뚜껑을 살짝 덮어 어둡게 둡니다.', '발아 후 창가로 옮기면 별도 흙 없이 5일 만에 새싹을 키울 수 있습니다.']
        },
        {
          id: 'pcont-marinate-tray',
          title: '생선·고기 해동 및 밑간 트레이',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['깨끗한 투명 용기에 냉동 재료를 올려 냉장실 해동 받침으로 씁니다.', '핏물이나 해동 물이 냉장고 선반에 흐르는 교차 오염을 막아 줍니다.', '사용 후 세척해 1회용 비닐봉투 사용량을 줄입니다.']
        },
        {
          id: 'pcont-soak-tub',
          title: '수세미·행주·얼룩 빨래 소량 담금통',
          difficulty: '매우 쉬움 · 3분',
          materials: '과탄산소다 또는 세제',
          steps: ['깊이가 있는 원형·사각 배달용기에 따뜻한 물과 과탄산소다를 녹입니다.', '얼룩진 아기 턱받이나 작은 행주, 칫솔 등을 잠시 담가 불립니다.', '큰 대야를 꺼내지 않아도 적은 물과 세제로 부분 세탁이 가능합니다.']
        },
        {
          id: 'pcont-wet-wipe-box',
          title: '리필형 물티슈·행주 티슈 보관 케이스',
          difficulty: '쉬움 · 5분',
          materials: '커터칼',
          steps: ['뚜껑이 단단히 닫히는 사각 용기 뚜껑 중앙에 타원형 인출 구멍을 오립니다.', '리필용 캡 없는 물티슈나 빨아 쓰는 키친타월 묶음을 안에 넣습니다.', '뚜껑을 닫아 건조를 막고 다 쓴 후에도 계속 리필팩만 갈아 씁니다.']
        },
        {
          id: 'pcont-seed-nursery',
          title: '구멍 뚫은 투명 미니 온실 모종 트레이',
          difficulty: '쉬움 · 5분',
          materials: '송곳, 배양토',
          steps: ['용기 바닥에 물 빠짐 구멍을 뚫고 배양토를 채워 작은 씨앗을 심습니다.', '뚜껑을 덮은 채 이쑤시개로 뚜껑에 환기 구멍 3~4개를 뚫어 줍니다.', '온도와 습도가 일정하게 유지되어 봄철 발아 성공률이 크게 높아집니다.']
        },
        {
          id: 'pcont-pet-travel-bowl',
          title: '산책·여행용 가벼운 반려동물 밥·물그릇',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['기름기 없이 말끔한 뚜껑 있는 원형 배달용기를 챙깁니다.', '뚜껑까지 닫으면 사료와 물을 분리해 한 번에 들고 나가기 가볍습니다.', '산책 후 씻어 말리면 다회용 휴대 그릇으로 계속 쓸 수 있습니다.']
        },
        {
          id: 'pcont-fridge-corral',
          title: '냉장고 일회용 소스·치즈 모아두기 바구니',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['투명한 사각 용기를 뚜껑 없이 냉장고 문 앞쪽 선반에 둡니다.', '여기저기 굴러다니는 버터 조각, 낱개 치즈, 미니 케첩을 한통에 모읍니다.', '한눈에 보여 유통기한이 지나 버리게 되는 식재료를 줄입니다.']
        },
        {
          id: 'pcont-hardware-sort',
          title: '나사·단추·못 작업 중 임시 부품 트레이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['가구 조립이나 가전 수리 시 바닥이 넓은 배달용기 뚜껑을 옆에 둡니다.', '풀어낸 나사와 와셔를 굴러가지 않게 한 통에 담아 분실을 막습니다.', '작업이 끝나면 바로 제자리에 조립해 깔끔히 정리합니다.']
        },
        {
          id: 'pcont-dough-proof',
          title: '빵 반죽 1차 발효용 투명 덮개 용기',
          difficulty: '매우 쉬움 · 2분',
          materials: '식용유 한 방울',
          steps: ['넓은 원형·사각 용기 안쪽에 기름을 아주 얇게 바르고 반죽을 넣습니다.', '뚜껑을 꽉 닫지 않고 살짝 얹어두면 반죽 겉면이 마르지 않고 발효됩니다.', '투명 벽면으로 부푼 크기를 한눈에 가늠하기 좋습니다.']
        },
        {
          id: 'pcont-sponge-bath',
          title: '어린이·모래놀이용 간이 주방·모래 틀',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['크기가 다양한 튼튼한 용기를 씻어 놀이터 모래놀이 바구니에 챙깁니다.', '뚜껑과 통에 모래를 채워 성 쌓기나 두부 모양 찍기 놀이 틀로 씁니다.', '깨지거나 밟혀도 위험한 파편이 생기지 않아 안전합니다.']
        },
        {
          id: 'pcont-brush-wash-basin',
          title: '화장 브러시·퍼프 세척 판 겸 그릇',
          difficulty: '쉬움 · 5분',
          materials: '글루건(선택: 바닥 돌기 무늬)',
          steps: ['작은 용기 바닥에 글루건으로 물결·점 무늬를 짜서 굳히면 세척판이 됩니다.', '글루건 없이도 용기 자체에 클렌저와 물을 풀어 브러시를 헹구기 좋습니다.']
        },
        {
          id: 'pcont-battery-collect',
          title: '폐건전지·폐의약품 임시 모음 안전함',
          difficulty: '매우 쉬움 · 2분',
          materials: '유성펜 또는 라벨지',
          steps: ['뚜껑이 있는 투명 용기 겉면에 ‘폐건전지 모음’이라고 적습니다.', '다 쓴 건전지나 유통기한 지난 약을 일반쓰레기통에 버리지 않고 모아 둡니다.', '통이 반쯤 차면 주민센터나 아파트 전용 수거함에 한 번에 비웁니다.']
        },
        {
          id: 'pcont-ice-brick',
          title: '캠핑·장보기용 사각 대형 아이스 블록 틀',
          difficulty: '매우 쉬움 · 1분(냉동 별도)',
          materials: '물',
          steps: ['뚜껑이 꽉 닫히는 사각 용기에 물을 80%만 채워 뚜껑을 덮고 얼립니다.', '아이스팩이 부족할 때 아이스박스 바닥에 납작하게 깔아 보냉제로 씁니다.', '해동 후에도 물이 흐르지 않아 식재료를 젖지 않게 보호합니다.']
        },
        {
          id: 'pcont-picnic-stack',
          title: '야외 소풍·캠핑용 겹쳐 쓰는 가벼운 앞접시',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['같은 규격의 깨끗한 흰색/투명 뚜껑 4~5장을 포개어 캠핑 가방에 넣습니다.', '일회용 종이접시 대신 과일이나 마른 안주를 올려 먹는 다회용 접시로 씁니다.', '물티슈나 물로 헹궈 집으로 가져와 다시 재사용합니다.']
        },
        {
          id: 'pcont-shoe-drip',
          title: '비 온 날 현관 앞 소형 우비·장화 물받이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['가장 큰 사각 탕용기나 찜용기 통을 현관문 안쪽에 놓습니다.', '젖은 작은 화분이나 아이 장화를 올려 두어 바닥 흙물 번짐을 막습니다.']
        },
        {
          id: 'pcont-glue-soak-label',
          title: '유리병 라벨 불릴 때 쓰는 물받이 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '따뜻한 물',
          steps: ['재사용할 작은 병이나 도구를 라벨 불릴 때 큰 냄비 대신 깊은 배달용기를 씁니다.', '따뜻한 물과 베이킹소다를 풀고 담가두면 설거지 싱크대를 차지하지 않습니다.']
        },
        {
          id: 'pcont-herb-chop',
          title: '다진 마늘·김치 썰기 시 바닥 이염 방지 받침',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['납작하고 넓은 사각 용기 뚜껑이 매끈하면 보조 소형 도마나 재료 받침으로 씁니다.', '양념 묻은 김치나 고기를 얹어 옮길 때 식탁이나 싱크대 오염을 줄입니다.']
        },
        {
          id: 'pcont-puzzle-tray',
          title: '퍼즐·보드게임 조각 분류 테이블 트레이',
          difficulty: '매우 쉬움 · 2분',
          materials: '얕은 용기 여러 개',
          steps: ['직소 퍼즐이나 조립 블록을 맞출 때 색상·모양별로 얕은 통에 담습니다.', '놀이를 멈출 때는 뚜껑까지 덮어 보관하면 조각을 잃어버릴 염려가 없습니다.']
        },
        {
          id: 'pcont-earplug-case',
          title: '구급약·상비약 외출용 반짇고리 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['가장 작은 반찬·소스 배달용기(원형 미니 통)를 바짝 건조합니다.', '밴드, 연고, 진통제, 알코올 솜 등을 담아 가방 안에 두면 물에 젖지 않습니다.']
        },
        {
          id: 'pcont-stain-tray',
          title: '세탁기·화장실 바닥 곰팡이 방지 받침',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['바닥에 닿으면 녹슬기 쉬운 쉐이빙 폼이나 철제 스프레이 캔을 놓습니다.', '뚜껑이나 얕은 통 위에 세워 두면 화장실 타일 바닥 녹물 자국을 예방합니다.']
        },
        {
          id: 'pcont-ice-cube-mold',
          title: '육수·다진 양념 큰 얼음 큐브 보관 틀',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['작은 원형 소스 용기 여러 개에 1인분씩 육수나 다진 마늘·생강을 채워 얼립니다.', '냉동된 뒤 바닥을 살짝 누르면 똑 떨어져 요리에 바로 넣기 편합니다.']
        },
        {
          id: 'pcont-diy-lightbox',
          title: '반투명 트레이로 만드는 휴대폰 트레이싱 도안판',
          difficulty: '매우 쉬움 · 3분',
          materials: '스마트폰(흰 화면 밝기 최대), 따라 그릴 종이',
          steps: ['흰 배경을 켠 스마트폰 위에 얕고 깨끗한 반투명 플라스틱 뚜껑을 덮습니다.', '그 위에 도안과 얇은 종이를 올리면 화면 터치 오작동 없이 밑그림을 따라 그립니다.']
        },
        {
          id: 'pcont-compost-catcher',
          title: '주방 음식물 찌꺼기 임시 모아두기 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['요리하면서 나오는 양파 껍질, 채소 자투리를 싱크대 위 낡은 배달통에 바로 담습니다.', '물기를 살짝 뺀 뒤 뚜껑을 덮어 두었다가 저녁에 음식물 수거함에 비워 줍니다.']
        },
        {
          id: 'pcont-dehumidify-box',
          title: '구멍 뚫은 뚜껑의 옷장용 재사용 제습 통',
          difficulty: '쉬움 · 5분',
          materials: '송곳, 염화칼슘(제습제 리필 알갱이) 또는 굵은 소금, 한지/키친타월',
          steps: ['깊은 용기 안에 제습 알갱이를 담고 입구 위를 얇은 한지나 키친타월로 덮습니다.', '뚜껑 안쪽에 큼직한 구멍을 여러 개 뚫어 닫으면 쏟을 걱정 없는 제습통이 됩니다.']
        }
      ]
    },
    {
      id: 'cardboard-box',
      name: '종이상자 (택배박스)',
      aliases: ['택배박스', '종이박스', '박스', '골판지', '상자', 'box'],
      category: '종이류',
      material: '골판지',
      recycleType: 'recycle',
      badgeText: '종이류 분리배출',
      popular: true,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '상자 크기·중량 편차로 단일 계수 미산정',
      co2Source: null,
      recycling: {
        method: '테이프와 운송장 스티커, 철제 스테이플러 심을 모두 떼어낸 뒤 상자를 납작하게 펼쳐 묶어서 종이류로 배출합니다.',
        rinse: '물이나 기름에 젖지 않도록 건조한 상태로 배출합니다.',
        parts: 'OPP 비닐 테이프와 개인정보가 담긴 택배 송장 스티커는 반드시 떼어 일반쓰레기로 버려야 합니다.',
        isTrash: '재활용 가능 (단, 기름·음식물에 심하게 오염된 피자박스 기름 부분은 일반쓰레기)',
        caution: '비 오는 날 젖은 종이는 재활용 품질이 떨어지므로 가능하면 마른 상태로 배출해 주세요.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'box-organizer',
          title: '옷장·책상 맞춤 정리 상자',
          difficulty: '쉬움 · 15분',
          materials: '가위, 포장지 또는 마스킹 테이프',
          steps: ['상자 윗날개 네 면을 안쪽으로 접어 벽면을 이중으로 탄탄하게 만듭니다.', '필요한 높이에 맞춰 자르고 겉면을 마스킹 테이프나 남은 종이로 감싸 마무리합니다.', '서류, 계절 잡화, 책 등을 크기에 맞게 모아 정리합니다.']
        },
        {
          id: 'box-pet-house',
          title: '반려동물 숨숨집·돌돌이 스크래처',
          difficulty: '보통 · 20분',
          materials: '커터칼, 종이테이프',
          steps: ['고양이·소형견이 드나들 수 있게 측면에 둥근 아치형 출입구를 도려냅니다.', '남은 골판지 조각은 폭 4cm 띠로 길게 자른 뒤 돌돌 말아 테이프로 감쌉니다.', '집 안 바닥에 스크래처 판으로 깔아 주면 긁기 놀이와 휴식을 함께 즐길 수 있습니다.']
        },
        {
          id: 'box-shipping',
          title: '중고거래·이사 보관용 포장 상자',
          difficulty: '매우 쉬움 · 5분',
          materials: '추가 준비물 없음',
          steps: ['바닥과 윗면 테이프를 떼어 납작하게 접어 옷장 틈새에 보관합니다.', '중고 물품 택배 발송이나 계절 용품 보관 상자가 필요할 때 바로 펼쳐 다시 씁니다.']
        },
        {
          id: 'box-cable-hide',
          title: '멀티탭·충전선 먼지 가림막 박스',
          difficulty: '쉬움 · 10분',
          materials: '가위 또는 커터칼',
          steps: ['상자 양옆 아래쪽에 전선이 통과할 작은 U자 홈을 냅니다.', '상자 안에 멀티탭을 넣고 뚜껑을 덮어 쌓이는 먼지를 차단합니다.', '(단, 전열기구 등 고전력·고발열 어댑터에는 사용하지 마세요.)']
        },
        {
          id: 'box-weed-mulch',
          title: '텃밭·화단 잡초 억제 바닥 깔개(멀칭)',
          difficulty: '매우 쉬움 · 5분',
          materials: '추가 준비물 없음',
          steps: ['비닐 테이프와 송장 스티커를 완전히 제거한 무지 골판지를 펼칩니다.', '텃밭이나 마당 화분의 작물 사이 땅 위에 넓게 깔고 물로 살짝 적셔 줍니다.', '햇빛을 막아 잡초가 자라지 않게 돕고 시간이 지나면 자연스럽게 흙으로 분해됩니다.']
        },
        {
          id: 'box-drop-cloth',
          title: '페인트칠·수리 작업 바닥 보호 매트',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['튼튼한 큰 택배박스를 이음새만 잘라 커다란 판 형태로 완전히 펼칩니다.', '가구 조립, 신발 방수 스프레이 분사, 화분 분갈이 시 바닥에 넓게 깔아 둡니다.', '비닐 보양재 없이도 장판 찍힘과 페인트·흙 얼룩을 막아 줍니다.']
        },
        {
          id: 'box-magazine-file',
          title: '사선 절단 책·서류 세움 꽂이(파일박스)',
          difficulty: '쉬움 · 10분',
          materials: '자, 유성펜, 커터칼, 마스킹 테이프',
          steps: ['좁고 깊은 상자의 윗부분을 앞쪽 낮고 뒤쪽 높게 대각선으로 선을 긋습니다.', '선을 따라 자르고 절단면을 테이프로 깔끔히 마감합니다.', '공책, 얇은 서류 파일, 도마나 트레이 등을 세워 보관하는 꽂이로 씁니다.']
        },
        {
          id: 'box-drawer-grid',
          title: '골판지 십자 교차 서랍 칸막이 제작',
          difficulty: '보통 · 15분',
          materials: '자, 가위 또는 커터칼',
          steps: ['서랍 깊이와 가로·세로 길이에 맞춰 두꺼운 골판지를 긴 띠 여러 개로 자릅니다.', '각 띠 중간마다 절반 높이까지 칼집을 내어 서로 우물 정(#) 자로 끼워 맞춥니다.', '비용 없이 서랍 안에 속옷·양말 크기 맞춤형 격자 칸막이를 완성합니다.']
        },
        {
          id: 'box-boot-shaper',
          title: '긴 부츠·장화 세움 삽입 지지대',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['단단한 골판지를 부츠 목 높이와 둘레에 맞게 직사각형으로 자릅니다.', '둥글게 말아 부츠 안쪽에 세워 넣으면 신발이 옆으로 쓰러지지 않습니다.', '통풍까지 유지되어 가죽 목 주름과 변형을 동시에 예방합니다.']
        },
        {
          id: 'box-parcel-divider',
          title: '접시·유리병 택배 발송용 격자 완충 칸',
          difficulty: '쉬움 · 10분',
          materials: '가위 또는 커터칼',
          steps: ['이사나 택배를 보낼 때 남은 골판지를 상자 높이에 맞게 띠 모양으로 자릅니다.', '서로 교차하도록 홈을 파서 상자 안에 격자 공간을 만듭니다.', '유리병이나 그릇 사이를 물리적으로 떼어 놓아 이동 중 파손을 막습니다.']
        },
        {
          id: 'box-rainy-doormat',
          title: '장마철 현관 젖은 우산·신발 물기 흡수 판',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['비 오는 날 현관문 바로 안쪽 바닥에 2~3겹 접은 깨끗한 골판지를 깝니다.', '밖에 나갔다 온 젖은 신발이나 우산 물기를 골판지가 바로 흡수합니다.', '마른 뒤 다시 세탁실 청소 밑판으로 쓰다가 오염 시 일반쓰레기로 비웁니다.']
        },
        {
          id: 'box-car-trunk-tray',
          title: '자동차 트렁크 흙·장보기 물품 방어 트레이',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['낮은 과일 상자나 사각 박스를 트렁크 바닥 한쪽에 둡니다.', '화분 흙, 등산화, 물기 있는 캠핑 장비를 박스 안에 실어 매트를 보호합니다.']
        },
        {
          id: 'box-knee-pad',
          title: '베란다·욕실 청소 시 무릎 보호 깔개',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 이중 골판지 박스를 2~3겹으로 납작하게 접습니다.', '타일 바닥을 닦거나 낮은 가구 밑을 정리할 때 무릎 아래에 깔고 작업합니다.', '딱딱한 바닥에서 오는 무릎 통증과 냉기를 간단히 줄여 줍니다.']
        },
        {
          id: 'box-underbed-bin',
          title: '침대·소파 밑 먼지 막이 슬림 보관함',
          difficulty: '쉬움 · 10분',
          materials: '커터칼, 마스킹 테이프',
          steps: ['침대 프레임 밑 높이를 재고 큰 택배박스 높이를 그보다 1~2cm 낮게 자릅니다.', '앞쪽에 손가락이 들어갈 반달형 손잡이 홈을 냅니다.', '계절 이불 커버나 보드게임 등을 넣어 침대 아래 데드스페이스를 활용합니다.']
        },
        {
          id: 'box-gift-wrap',
          title: '자투리 천·종이로 감싼 수제 선물 상자',
          difficulty: '보통 · 15분',
          materials: '남은 포장지 또는 자투리 천, 양면테이프·마끈',
          steps: ['송장 자국 없는 작은 깨끗한 박스의 거친 겉면에 자투리 천이나 종이를 감쌉니다.', '안쪽에 신문지나 얇은 종이를 채워 선물을 담고 마끈으로 묶어 전달합니다.', '새 선물 상자를 사는 비용과 일회용 포장재를 동시에 아낍니다.']
        },
        {
          id: 'box-table-easel',
          title: '어린이·어른용 접이식 탁상 이젤 거치대',
          difficulty: '보통 · 20분',
          materials: '자, 커터칼, 종이테이프',
          steps: ['상자의 큰 두 면이 삼각형 지지대처럼 비스듬히 서도록 접힘 선을 따라 자릅니다.', '아래쪽 끝에는 스케치북이나 태블릿이 미끄러지지 않도록 2cm 턱을 접어 붙입니다.', '사용하지 않을 때는 납작하게 접어 책꽂이 옆에 꽂아 둡니다.']
        },
        {
          id: 'box-shred-voidfill',
          title: '잘게 자른 골판지 친환경 택배 완충재',
          difficulty: '쉬움 · 10분',
          materials: '튼튼한 가위',
          steps: ['송장과 테이프가 없는 순수 골판지 조각을 가로·세로 3~5cm 크기로 자릅니다.', '손으로 가볍게 구겨 탄력을 준 뒤 택배 상자 빈 공간에 채웁니다.', '플라스틱 에어캡을 쓰지 않고도 물건 흔들림을 안정적으로 잡아 줍니다.']
        },
        {
          id: 'box-bag-bottom-pad',
          title: '처지는 천 에코백·가방 바닥 보강 깔창',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위, 마스킹 테이프(테두리 보강용)',
          steps: ['에코백이나 장바구니 바닥 넓이에 맞춰 두꺼운 골판지를 직사각형으로 자릅니다.', '가방 바닥이 젖었을 때를 대비해 테두리를 테이프로 감싸 내구성을 높입니다.', '바닥에 넣어두면 무거운 장을 보거나 책을 넣어도 가방 모양이 찌그러지지 않습니다.']
        },
        {
          id: 'box-fridge-mat',
          title: '냉장고 채소칸 밑면 흙·물기 받침 깔개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['무코팅 무지 골판지를 냉장고 채소 서랍 바닥 크기에 맞춰 재단합니다.', '서랍 바닥에 깔아 두면 감자·고구마의 흙과 수분을 흡수합니다.', '더러워지면 골판지만 쏙 빼서 교체하면 되어 서랍 통을 씻는 수고가 줄어듭니다.']
        },
        {
          id: 'box-paint-stencil',
          title: '페인트 벽칠·가구 리폼 모서리 가림판',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['평평한 골판지 한 조각을 직각으로 깔끔히 잘라 손잡이처럼 쥡니다.', '벽 몰딩이나 문틀 근처에 페인트를 칠할 때 틈새에 대고 붓질합니다.', '마스킹 테이프를 벽 전체에 길게 붙였다 떼는 쓰레기를 크게 줄여 줍니다.']
        },
        {
          id: 'box-car-sunvisor',
          title: '여름철 주차 차량 앞유리 간이 햇빛 가리개',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['가장 큰 텔레비전·가전·대형 택배박스 두 면을 길게 펼쳐 보관합니다.', '야외 직사광선 아래 주차할 때 대시보드 위 앞유리 안쪽에 세워 둡니다.', '실내 온도 상승과 핸들 과열을 막아 에어컨 초기 가동 에너지를 줄여 줍니다.']
        },
        {
          id: 'box-moving-slider',
          title: '무거운 가구 옮길 때 바닥 긁힘 방지 글라이드',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 골판지를 가구 다리보다 조금 크게 4조각 자릅니다.', '책장이나 소파를 살짝 들어 다리 밑에 골판지를 한 장씩 끼워 넣습니다.', '장판이나 강화마루가 찢어지지 않고 혼자서도 미끄러뜨려 이동할 수 있습니다.']
        },
        {
          id: 'box-plant-shade',
          title: '강한 여름 햇볕 가리는 베란다 식물 차광판',
          difficulty: '매우 쉬움 · 3분',
          materials: '집게 또는 끈',
          steps: ['직사광선에 약한 다육이·고사리 화분 옆에 골판지 상자 한쪽 면을 세워 둡니다.', '한낮 가장 뜨거운 시간대(12~15시)에만 임시 그늘을 만들어 잎 화상을 막습니다.']
        },
        {
          id: 'box-kids-playhouse',
          title: '대형 박스로 만드는 아이 비밀 집·인형극장',
          difficulty: '보통 · 30분',
          materials: '커터칼, 크레파스·색연필, 종이테이프',
          steps: ['가전·가구 배송 시 나온 큰 상자 앞면에 창문과 여닫이문을 칼로 잘라 냅니다.', '절단면은 손이 베이지 않게 종이테이프로 한 겹 감싸 줍니다.', '아이와 함께 겉면에 그림을 그려 일회성 장난감 대신 창의 놀이 공간으로 씁니다.']
        },
        {
          id: 'box-compost-carbon',
          title: '화분·텃밭 퇴비통 탄질비 맞추기용 갈색 재료',
          difficulty: '쉬움 · 5분',
          materials: '가위, 물',
          steps: ['코팅·테이프·잉크가 거의 없는 무지 갈색 골판지를 3cm 크기로 찢습니다.', '집에서 텃밭 퇴비를 만들 때 음식물 찌꺼기(녹색)와 섞어 줍니다.', '악취와 파리 발생을 줄이고 균형 잡힌 퇴비 숙성을 돕습니다.']
        },
        {
          id: 'box-linen-fold-board',
          title: '티셔츠·수건 가게처럼 각 잡는 빨래 개기 판',
          difficulty: '쉬움 · 15분',
          materials: '자, 커터칼, 마스킹 테이프',
          steps: ['깨끗한 골판지로 가로 22cm, 세로 60cm 패널을 3등분 접히게 만들고 양날개를 2개 붙입니다.', '티셔츠를 얹고 왼쪽·오른쪽·아랫면 순으로 접어 올리면 3초 만에 개집니다.', '옷장 안에 넣었을 때 크기가 일정해 수납 효율이 크게 올라갑니다.']
        },
        {
          id: 'box-ring-toss',
          title: '종이 원반·고리 던지기 가족 놀이 세트',
          difficulty: '쉬움 · 15분',
          materials: '컴퍼스(또는 둥근 접시), 커터칼, 굵은 종이 심지',
          steps: ['골판지에 둥근 접시를 대고 바깥원과 안쪽원을 그려 도넛 고리 4개를 오립니다.', '작은 상자 구멍에 휴지 심지나 페트병을 세워 과녁 기둥을 만듭니다.', '거실에서 고리를 던져 걸어 보는 친환경 실내 놀이를 즐깁니다.']
        },
        {
          id: 'box-door-cushion',
          title: '바람에 흔들리는 가구·창문 틈새 완충 끼우개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['작은 골판지를 폭 3cm로 잘라 반으로 두세 번 접어 쐐기 모양을 만듭니다.', '바람에 덜컹거리는 베란다 창틀이나 수납장 다리 밑 균형 잡기에 끼워 둡니다.']
        },
        {
          id: 'box-yarn-loom',
          title: '사각형 골판지 미니 베틀(티코스터 짜기)',
          difficulty: '보통 · 25분',
          materials: '자, 가위, 자투리 뜨개실, 굵은 바늘',
          steps: ['네모난 튼튼한 골판지 위아래 변에 1cm 간격으로 0.8cm 깊이의 홈을 냅니다.', '홈마다 세로 실을 팽팽히 걸고 다른 색 실을 위아래로 교차해 엮어 나갑니다.', '완성 후 홈에서 매듭을 풀어 내면 헌 실을 재활용한 컵받침이 완성됩니다.']
        },
        {
          id: 'box-tool-shadowboard',
          title: '벽걸이·서랍 속 공구 모양 맞춤 홈 정리판',
          difficulty: '보통 · 20분',
          materials: '두꺼운 골판지 2겹, 펜, 커터칼, 풀',
          steps: ['바닥 판 1장 위에 공구(가위, 드라이버, 플라이어)를 얹고 둘레를 따라 그립니다.', '두 번째 판에서 공구 모양대로 구멍을 파낸 뒤 바닥 판 위에 풀로 붙입니다.', '공구 제자리가 한눈에 보여 쓰고 난 뒤 바로 제자리에 꽂아 잃어버리지 않습니다.']
        }
      ]
    },
    {
      id: 'milk-carton',
      name: '우유팩·종이팩',
      aliases: ['우유팩', '주스팩', '두유팩', '멸균팩', '종이팩'],
      category: '종이팩',
      material: '종이+PE(또는 알루미늄)',
      recycleType: 'recycle',
      badgeText: '종이팩 전용배출 (일반폐지 구분)',
      popular: true,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '용량·규격 편차로 단일 계수 미산정',
      co2Source: null,
      recycling: {
        method: '내용물을 비우고 물로 깨끗이 헹군 뒤, 가위로 펼쳐 말려 일반 종이류(폐지)와 구분해 종이팩 전용 수거함이나 주민센터에 배출합니다.',
        rinse: '우유나 두유 잔여물이 상하지 않도록 찬물로 2~3번 헹군 뒤 완전히 건조해 주세요.',
        parts: '플라스틱 마개(캡)와 빨대는 분리하여 각각 플라스틱류/일반쓰레기로 버립니다.',
        isTrash: '재활용 가능 (일반 폐지가 아닌 종이팩 전용 배출 권장)',
        caution: '은박이 붙은 멸균팩과 일반 살균팩(우유팩)은 지자체·수거함에 따라 구분 수거하므로 안내 문구를 확인해 주세요.',
        source: '환경부·한국소비자원 종이팩 분리배출 안내'
      },
      reuse: [
        {
          id: 'milk-cutting-mat',
          title: '도마 위 김치·생선 손질 일회용 방수 시트',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['깨끗이 헹궈 말린 1000ml 우유팩의 밑면과 옆 이음새를 가위로 잘라 넓게 펼칩니다.', '도마 위에 펼쳐 두고 김치, 생선, 마늘 등을 썰면 도마 이염과 냄새 배임을 막습니다.', '손질 후 물로 간단히 헹구거나 쓰레기를 말아 싸서 버려 세제와 물을 아낍니다.']
        },
        {
          id: 'milk-freezer-bin',
          title: '냉동실 식재료 세움 정리 칸막이',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위 (1000ml 우유팩 여러 개)',
          steps: ['우유팩 위쪽 지붕 부분을 모두 잘라 직사각 기둥 통 여러 개를 만듭니다.', '냉동실 바구니 안에 나란히 세워 떡, 다진 고기, 식빵을 세로로 꽂습니다.', '아래쪽에 파묻혀 잊어버리는 냉동 식재료를 줄여 음식물 폐기를 막습니다.']
        },
        {
          id: 'milk-seed-pot',
          title: '배수 구멍 뚫은 허브·모종 방수 포트',
          difficulty: '쉬움 · 5분',
          materials: '가위, 송곳, 배양토',
          steps: ['원하는 높이(10~12cm)로 우유팩 윗부분을 잘라냅니다.', '바닥 모서리에 송곳이나 가위로 물빠짐 구멍을 3~4개 뚫습니다.', '방수 코팅 덕분에 물이 새지 않아 상추나 허브 모종을 튼튼히 키울 수 있습니다.']
        },
        {
          id: 'milk-drawer-div',
          title: '서랍 속 사각 소품 맞춤 칸막이',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위',
          steps: ['서랍 안쪽 깊이에 맞게 건조한 500ml·1000ml 우유팩을 같은 높이로 자릅니다.', '원한다면 위쪽 1cm를 바깥으로 접어 테두리를 탄탄하게 보강합니다.', '서랍 구석에 나란히 끼워 양말, 립밤, 면봉, 건전지 등을 깔끔히 분리합니다.']
        },
        {
          id: 'milk-fry-oil-absorber',
          title: '기름·국물 찌꺼기 흡수 후 안전한 일반 배출 통',
          difficulty: '매우 쉬움 · 3분',
          materials: '못 쓰는 신문지·키친타월',
          steps: ['남은 볶음 기름이나 적은 양의 국물을 우유팩 안에 조심히 붓습니다.', '안쪽에 폐휴지나 키친타월을 넣어 기름을 완전히 흡수시킨 뒤 윗입구를 접어 고정합니다.', '기름을 하수구로 흘려보내는 수질 오염을 막고 안전하게 종량제봉투로 버립니다.']
        },
        {
          id: 'milk-ice-pack-mold',
          title: '아이스박스용 튼튼한 사각 얼음 팩 만들기',
          difficulty: '매우 쉬움 · 3분(냉동 별도)',
          materials: '물, 스카치테이프(또는 집게)',
          steps: ['깨끗이 씻은 우유팩에 물을 80% 정도 채운 뒤 윗입구를 접어 테이프나 집게로 닫습니다.', '냉동실에 세워 얼리면 반듯한 직사각형 대용량 얼음이 됩니다.', '야외 나들이 시 종이팩을 뜯어 얼음만 꺼내거나 통째로 보냉 통에 넣어 씁니다.']
        },
        {
          id: 'milk-paint-tray',
          title: '물감·바니쉬 롤러 작업용 얕은 일회용 트레이',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['우유팩을 옆으로 뉘인 상태에서 윗면 넓은 사각 판만 칼·가위로 도려냅니다.', '내부 코팅 덕분에 물감이나 접착제가 스며들지 않아 페인트 트레이로 훌륭합니다.', '작업 후 굳으면 그대로 접어 버리면 되어 큰 붓통 씻는 물을 절약합니다.']
        },
        {
          id: 'milk-under-sink-liner',
          title: '싱크대 아래 젖은 세제·수세미 물받침',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['우유팩 한쪽 면을 3~4cm 높이의 얕은 배 모양 트레이로 잘라냅니다.', '설거지 솔이나 철수세미, 작은 세제 통 아래에 깔아 둡니다.', '내부 PE 방수층이 물기를 완벽히 막아 나무 선반이 썩거나 붓는 것을 방지합니다.']
        },
        {
          id: 'milk-book-corner-guard',
          title: '책·액자 모서리 찌그러짐 방지 택배 보호 캡',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위',
          steps: ['우유팩 밑면의 네모지고 튼튼한 모서리 부분을 삼각형·직각 형태로 잘라냅니다.', '중고 책을 택배로 보낼 때 책 네 귀퉁이에 종이팩 모서리를 덧대어 테이프로 고정합니다.', '두꺼운 질긴 종이 재질이라 배송 중 모서리 구겨짐을 확실히 막아 줍니다.']
        },
        {
          id: 'milk-mini-dustpan',
          title: '방수 힘 있는 간이 미니 쓰레받기',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['우유팩 입구 윗부분을 대각선으로 비스듬히 잘라 손잡이 겸 빗면 형태를 만듭니다.', '앞쪽 끝면을 평평하게 다듬으면 바닥의 흙이나 유리 미세 가루를 담기 좋습니다.', '오염된 먼지나 깨진 조각을 쓸어 담은 뒤 입구를 접어 그대로 버릴 수 있습니다.']
        },
        {
          id: 'milk-meat-thaw-mat',
          title: '냉동 고기·해산물 받침 및 물기 빼기 판',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['깨끗이 씻어 말린 우유팩을 넓게 펼쳐 접시처럼 씁니다.', '냉동된 고기나 생선을 해동하거나 밀가루·빵가루를 묻힐 때 아래에 깝니다.', '밀가루가 사방에 튀지 않고 작업 후 시트만 접어 치우면 됩니다.']
        },
        {
          id: 'milk-bag-scoop',
          title: '쌀·반려동물 사료·원예 흙 퍼담는 각진 스쿱',
          difficulty: '쉬움 · 5분',
          materials: '가위',
          steps: ['입구가 단단히 밀봉된 우유팩 바닥을 남기고 윗부분과 앞면을 사선으로 잘라 냅니다.', '사각 모서리가 잡기 편하고 단단해 좁은 통 안의 흙이나 모래를 뜨기 편합니다.']
        },
        {
          id: 'milk-door-stopper',
          title: '모래·자갈 넣은 방수 문 고정 스토퍼',
          difficulty: '쉬움 · 10분',
          materials: '자갈·모래 또는 안 쓰는 돌, 포장 테이프·자투리 천',
          steps: ['우유팩 안에 모래나 작은 자갈을 꽉 채우고 윗지붕을 다시 접어 테이프로 단단히 봉합니다.', '겉면을 깔끔한 종이나 천으로 한 바퀴 감싸 마감합니다.', '창문을 열었을 때 방문이 쾅 닫히지 않게 받쳐 두는 묵직한 문 고정대로 씁니다.']
        },
        {
          id: 'milk-funnel-pour',
          title: '가늘게 접어 따르는 일회용 방수 깔때기',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['펼친 우유팩 조각을 원뿔 모양으로 돌돌 말거나 지붕 꼭짓점 부분만 잘라 씁니다.', '기름이나 세제, 곡물을 좁은 병 입구에 옮겨 부을 때 깔때기 대용으로 활용합니다.']
        },
        {
          id: 'milk-wallet-origami',
          title: '방수 지폐·카드 수납 종이팩 접이식 미니 지갑',
          difficulty: '보통 · 20분',
          materials: '자, 가위, 벨크로(찍찍이) 또는 똑딱이 단추',
          steps: ['깨끗이 씻어 말린 1000ml 멸균·우유팩의 위아래를 자르고 옆면대로 3등분 접습니다.', '안쪽 면을 주머니처럼 반 접어 양옆을 겹친 뒤 덮개 날개를 내려 접습니다.', '안쪽에 찍찍이 테이프를 붙이면 젖지 않고 질긴 동전·영수증 파우치가 완성됩니다.']
        },
        {
          id: 'milk-silver-foil-reflector',
          title: '은박 멸균팩 안쪽 면을 활용한 화분·창가 빛 반사판',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위 (안쪽 은박 코팅된 멸균팩 사용)',
          steps: ['안쪽이 은박으로 코팅된 두유·멸균팩을 넓게 펼쳐 깨끗이 닦습니다.', '해가 한쪽에서만 드는 실내 화분 뒤쪽에 세워 둡니다.', '햇빛을 반대편 잎으로 반사해 주어 식물이 한쪽으로 휘어 자라는 현상을 줄여 줍니다.']
        },
        {
          id: 'milk-egg-carton-sprout',
          title: '창틀 너비 딱 맞는 긴 허브 직사각 화분',
          difficulty: '쉬움 · 5분',
          materials: '가위, 송곳, 배양토',
          steps: ['우유팩을 세우지 않고 옆으로 뉘어 윗면 한쪽만 직사각형 창처럼 오려냅니다.', '바닥 면에 물빠짐 구멍을 내고 아래에 자른 다른 우유팩 뚜껑 판을 받침으로 깝니다.', '좁은 창틀 선반 위 공간에 길게 놓아 쪽파나 새싹 채소를 키우기 알맞습니다.']
        },
        {
          id: 'milk-cable-wrap-card',
          title: '단단한 코팅 카드형 이어폰·충전선 감개',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['펼친 우유팩의 가장 튼튼한 벽면을 명함 크기 직사각형으로 자릅니다.', '양옆 가운데를 둥근 모래시계 모양으로 오목하게 파내고 끝에 칼집을 살짝 냅니다.', '남는 줄을 8자나 둥글게 감아 끝부분을 칼집에 끼워 가방 속 엉킴을 방지합니다.']
        },
        {
          id: 'milk-camping-tinder',
          title: '왁스·종이 성분의 캠핑 장작 착화 보조 조각',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위 (알루미늄 없는 일반 PE 살균팩만)',
          steps: ['완전히 마른 일반 우유팩(비닐/은박 멸균팩 제외)을 폭 2cm 띠로 자릅니다.', '야외 캠핑 화로대에서 장작에 처음 불을 붙일 때 바람이 불어도 잘 타는 불쏘시개로 씁니다.']
        },
        {
          id: 'milk-soap-mold',
          title: '폐식용유·잔여 비누 조각 재성형 비누 틀',
          difficulty: '보통 · 15분',
          materials: '가위, 못 쓰는 비누 자투리, 물(또는 오일/가성소다 없이 중탕)',
          steps: ['우유팩 아래 7cm만 남기고 잘라 네모난 방수 틀을 만듭니다.', '작아서 쓰기 불편한 자투리 비누 조각을 모아 약한 열로 녹인 뒤 틀에 붓습니다.', '하루 굳힌 뒤 우유팩 껍질만 조심히 찢어 벗겨내면 깔끔한 사각 비누가 됩니다.']
        },
        {
          id: 'milk-pet-bowl-travel',
          title: '외출 시 펼쳐 접는 반려동물 급수 컵',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['깨끗한 200ml~500ml 작은 우유팩을 납작하게 접어 가방에 한 장 넣습니다.', '산책 중 강아지가 목마를 때 입구를 살짝 벌려 물을 부어 먹입니다.', '쓰고 난 뒤 물기를 털어 집에서 다시 말려 쓰거나 종이팩함으로 분리합니다.']
        },
        {
          id: 'milk-knife-sheath',
          title: '캠핑·이사 시 식칼·가위 날 안전 보호집',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위, 포장 테이프',
          steps: ['칼날 길이보다 2cm 길게 우유팩을 반으로 접어 칼이 쏙 들어갈 칼집 모양을 잡습니다.', '절단면 바깥쪽을 테이프로 여러 번 감아 튼튼하게 보강합니다.', '이사나 캠핑 이동 시 날카로운 부엌칼과 원예 가위를 안전하게 감싸 운반합니다.']
        },
        {
          id: 'milk-vase-sleeve',
          title: '유리병 없이 세우는 꽃다발 수분 운반 컵',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위, 젖은 키친타월',
          steps: ['우유팩 윗부분을 자르고 안쪽에 물 조금(또는 젖은 키친타월)을 깝니다.', '선물 받거나 채취한 생화 줄기를 꽂아 이동 중 시들지 않게 보호합니다.']
        },
        {
          id: 'milk-brush-rest',
          title: '사용 중인 페인트 붓·주방 조리도구 받침',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['우유팩 한 면의 가운데를 V자 홈으로 살짝 접어 올립니다.', '조리 중 국자나 페인트칠 중간의 붓을 올려 두면 식탁·작업대가 더러워지지 않습니다.']
        },
        {
          id: 'milk-door-card-protector',
          title: '서랍·현관 우유팩 꺾임 방지 라벨·포켓',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위, 유성펜 또는 양면테이프',
          steps: ['우유팩 옆면 한쪽과 접힌 아래 4cm를 남겨 납작한 작은 벽걸이 주머니를 만듭니다.', '신발장 문 안쪽이나 현관에 붙여 우편물 영수증이나 차 키를 꽂아 둡니다.']
        },
        {
          id: 'milk-fridge-condiment',
          title: '냉장고 문짝 좁은 병·튜브 세움 수납칸',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['500ml 우유팩을 높이 10cm로 잘라 냉장고 문 안쪽 선반 폭에 맞춥니다.', '소스 봉지, 겨자 튜브, 작은 간장병을 세워 두면 문을 열 때마다 넘어지지 않습니다.']
        },
        {
          id: 'milk-cookie-mold',
          title: '우유푸딩·젤리·사각 아이스크림 성형 틀',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위, 스카치테이프',
          steps: ['살균 우유팩을 완전히 헹궈 말린 뒤 원하는 높이로 윗부분을 자릅니다.', '따뜻하게 식힌 푸딩·젤리 원액을 붓고 냉장고에서 굳힙니다.', '팩 모서리 한 줄만 가위로 잘라 껍질을 벗기면 반듯한 디저트 블록이 나옵니다.']
        },
        {
          id: 'milk-coaster-waterproof',
          title: '물에 젖지 않는 야외용 코팅 컵받침',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위 (2겹 겹칠 시 접착제)',
          steps: ['펼친 우유팩 바닥이나 옆면을 9×9cm 정사각형 두 장으로 자릅니다.', '하얀 안쪽 코팅 면이 바깥으로 향하게 맞대어 붙이면 방수 컵받침이 됩니다.', '얼음컵의 결로 물기가 떨어져도 휴지로 슥 닦아 바로 재사용할 수 있습니다.']
        },
        {
          id: 'milk-palette-scrape',
          title: '프라이팬·오븐 기름 긁어내는 부드러운 스크래퍼',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['씻어 말린 두꺼운 우유팩 조각을 명함 크기로 4등분해 싱크대 옆에 둡니다.', '기름기 묻은 팬을 세척하기 전 이 조각으로 소스와 기름을 긁어 모읍니다.', '코팅 프라이팬에 흠집을 내지 않으면서 설거지 물과 세제를 반으로 줄입니다.']
        },
        {
          id: 'milk-plant-collar',
          title: '어린 텃밭 모종 해충 접근 방지 종이 칼라',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['우유팩을 위아래 모두 잘라 높이 6cm의 사각·원통 고리를 만듭니다.', '야외 화분이나 텃밭에 어린 모종을 심은 직후 줄기 둘레 흙에 살짝 꽂아 둡니다.', '밤사이 달팽이나 굼벵이가 어린 줄기를 갉아먹는 피해를 자연스럽게 줄여 줍니다.']
        }
      ]
    },
    {
      id: 'old-clothes',
      name: '헌 옷 (의류)',
      aliases: ['헌옷', '옷', '티셔츠', '청바지', '의류', '양말', '가방'],
      category: '의류',
      material: '면 / 폴리에스터 등 섬유',
      recycleType: 'recycle',
      badgeText: '의류수거함 / 기부·재사용',
      popular: true,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '소재·중량 편차로 단일 계수 미산정',
      co2Source: null,
      recycling: {
        method: '깨끗하고 입을 수 있는 옷은 의류수거함 또는 아름다운가게·굿윌스토어 등에 기부합니다. 젖거나 곰팡이·오염이 심한 옷은 일반쓰레기입니다.',
        rinse: '수거함에 넣기 전 세탁하여 완전히 건조된 상태로 배출해야 다른 옷이 오염되지 않습니다.',
        parts: '주머니 속 영수증·동전·휴지 등을 비우고 배출해 주세요.',
        isTrash: '재활용 가능(의류수거함) / 훼손·오염 의류, 솜이불, 베개는 종량제봉투',
        caution: '바퀴 달린 여행용 가방, 솜이불, 방석, 인형, 젖은 옷은 의류수거함 투입 금지 품목입니다.',
        source: '한국환경공단·지자체 의류수거함 배출 기준'
      },
      reuse: [
        {
          id: 'cloth-rag',
          title: '면 티셔츠 기름때·먼지 청소용 걸레',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위',
          steps: ['물 흡수가 좋은 헌 면 티셔츠나 내복을 손바닥 크기로 네모나게 자릅니다.', '통에 담아 두었다가 가스레인지 기름때, 창틀 먼지, 신발 밑창 닦기 등에 쓰고 물티슈를 줄입니다.']
        },
        {
          id: 'cloth-ecobag',
          title: '바느질 없는 티셔츠 매듭 에코백',
          difficulty: '쉬움 · 15분',
          materials: '가위',
          steps: ['티셔츠의 양쪽 소매와 목 파임을 가위로 깊게 잘라내어 가방 손잡이를 만듭니다.', '아랫단을 3cm 폭의 술(프린지) 모양으로 일정하게 여러 가닥 자릅니다.', '앞판과 뒷판의 술을 서로 2번씩 꽉 매듭지어 바느질 없이 튼튼한 장바구니로 완성합니다.']
        },
        {
          id: 'cloth-cushion',
          title: '유리병·노트북 보호용 소매 완충 커버',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위',
          steps: ['두꺼운 니트, 기모 맨투맨의 소매 부분만 팔 길이만큼 잘라냅니다.', '한쪽 끝을 안쪽에서 묶거나 꿰매어 막으면 완충 주머니가 됩니다.', '여행 시 깨지기 쉬운 유리병, 와인병, 카메라 렌즈 커버로 씌워 보호합니다.']
        },
        {
          id: 'cloth-tugtoy',
          title: '반려견 매듭 터그·노즈워크 장난감',
          difficulty: '쉬움 · 10분',
          materials: '가위 (깨끗이 세탁한 무늬·단추 없는 면 티셔츠)',
          steps: ['단추·지퍼 없는 면 티셔츠를 길쭉한 끈 3~4가닥으로 자릅니다.', '세 가닥을 머리 땋듯 단단히 땋은 뒤 양 끝을 굵게 매듭지어 고정합니다.', '매듭 틈새에 작은 간식을 끼워 노즈워크나 터그 놀이 장난감으로 씁니다.']
        },
        {
          id: 'cloth-flat-mop-pad',
          title: '밀대 청소기 전용 극세사·면 교체 패드',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['면 티셔츠·수면 잠옷·플리스 천을 막대밀대 헤드보다 사방 4cm 크게 자릅니다.', '정전기 청소포 일회용 부직포 대신 밀대 홈에 네 모서리를 끼워 고정합니다.', '바닥 청소 후 빨아서 재사용하거나 오염이 심하면 그대로 일반 폐기합니다.']
        },
        {
          id: 'cloth-draft-snake',
          title: '문틈·창틀 외풍 막는 원통형 방풍 쿠션',
          difficulty: '쉬움 · 15분',
          materials: '가위, 실과 바늘(또는 고무줄), 자투리 헌 양말·천 조각',
          steps: ['헌 긴 바지 다리 한쪽이나 긴팔 소매 한쪽 끝을 단단히 묶거나 꿰맵니다.', '안쪽에 입기 힘든 자투리 천·짝 잃은 양말을 뭉쳐 촘촘히 채워 넣습니다.', '반대쪽 입구도 묶어 닫은 뒤 겨울철 방문·현관 문틈 아래에 받쳐 난방비를 아낍니다.']
        },
        {
          id: 'cloth-pot-trivet',
          title: '두꺼운 청바지·코트 원단 겹쳐 만든 냄비 받침',
          difficulty: '보통 · 20분',
          materials: '가위, 실과 바늘 (합성섬유 제외, 순수 면·데님만 사용)',
          steps: ['두꺼운 청바지 다리나 면 캔버스 원단을 18×18cm 사각형 4~5장으로 자릅니다.', '합성폴리에스터는 열에 녹으므로 반드시 두꺼운 순면 원단만 여러 겹 겹칩니다.', '가장자리를 홈질해 고정하면 식탁을 보호하는 튼튼한 다회용 냄비받침이 됩니다.']
        },
        {
          id: 'cloth-hair-scrunchie',
          title: '자투리 천·고무줄로 만드는 패브릭 곱창끈',
          difficulty: '보통 · 15분',
          materials: '가위, 실과 바늘, 고무줄',
          steps: ['예쁜 패턴의 셔츠·원피스 자투리를 길이 40cm, 폭 10cm 띠로 자릅니다.', '긴 변을 반으로 접어 바느질해 원통을 만든 뒤 겉면이 나오게 뒤집습니다.', '안쪽에 고무줄을 끼워 매듭짓고 양쪽 천 끝을 마주 꿰매어 완성합니다.']
        },
        {
          id: 'cloth-plant-tie',
          title: '토마토·덩굴식물 줄기 고정 부드러운 천 끈',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['면 티셔츠나 레깅스 원단을 폭 1.5cm, 길이 20cm 정도의 긴 띠로 자릅니다.', '양손으로 띠를 쭉 잡아당기면 가장자리가 안쪽으로 말리며 부드러운 줄이 됩니다.', '플라스틱 타이와 달리 줄기에 흠집을 내지 않고 식물 지지대에 묶기 좋습니다.']
        },
        {
          id: 'cloth-denim-pocket-wall',
          title: '청바지 뒷주머니 벽걸이 수납 포켓',
          difficulty: '보통 · 15분',
          materials: '가위, 실과 바늘(또는 두꺼운 마끈·나무 막대)',
          steps: ['낡은 청바지에서 튼튼한 뒷주머니 2~3개가 붙은 천을 여유 있게 직사각형으로 오립니다.', '윗단에 나무젓가락이나 나뭇가지를 감아 고정하고 끈을 달아 벽에 겁니다.', '가위, 리모컨, 열쇠, 원예 도구 같은 생활 소품을 꽂아 두는 벽 포켓으로 씁니다.']
        },
        {
          id: 'cloth-shoe-polish',
          title: '구두·가죽 가방 광택용 부드러운 면 천',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['보풀이 적고 결이 고운 면 드레스셔츠나 속옷, 면 티셔츠 조각을 고릅니다.', '손가락 두 마디에 팽팽하게 감아 가죽 크림·클리너를 묻혀 구두를 닦습니다.', '일반 휴지처럼 먼지나 종이 가루가 가죽에 남지 않아 광택 내기에 좋습니다.']
        },
        {
          id: 'cloth-tshirt-yarn',
          title: '티셔츠 연속 재단 패브릭얀 컵받침·바구니 뜨기',
          difficulty: '보통 · 30분',
          materials: '가위 (뜨개 시 굵은 코바늘 또는 손뜨개)',
          steps: ['봉제선 없는 면 티셔츠 몸통을 옆선 끝 2cm만 남기고 2cm 폭으로 가로 재단합니다.', '남겨둔 2cm 연결 부위를 대각선으로 연결해 자르면 하나의 긴 실타래(패브릭얀)가 됩니다.', '손가락 뜨개나 굵은 코바늘로 둥글게 짜면 튼튼한 컵받침이나 소품 바구니가 됩니다.']
        },
        {
          id: 'cloth-pipe-frost-wrap',
          title: '겨울철 베란다 수도계량기·배관 보온 덮개',
          difficulty: '매우 쉬움 · 5분',
          materials: '끈 또는 포장 테이프',
          steps: ['안 입는 패딩 점퍼, 두꺼운 스웨터, 플리스 집업을 준비합니다.', '영하권 한파가 오기 전 야외 수도꼭지나 베란다 노출 배관 둘레에 꽉 감쌉니다.', '끈이나 테이프로 풀어지지 않게 동여매 동파 사고를 예방합니다.']
        },
        {
          id: 'cloth-produce-bag',
          title: '메쉬·망사 셔츠나 얇은 면으로 만든 다회용 채소 주머니',
          difficulty: '보통 · 15분',
          materials: '가위, 끈, 바늘과 실',
          steps: ['얇은 면 블라우스나 통풍 좋은 스포츠 메쉬 티셔츠를 25×30cm 주머니 크기로 자릅니다.', '양옆과 바닥을 꿰매고 윗입구 2cm를 접어 꿰맨 뒤 끈을 끼워 조임 주머니를 만듭니다.', '마트에서 일회용 비닐 롤봉투 대신 과일과 채소를 담는 프로듀스 백으로 씁니다.']
        },
        {
          id: 'cloth-wrist-rest',
          title: '키보드·마우스 손목 받침대 만들기',
          difficulty: '쉬움 · 15분',
          materials: '가위, 바늘과 실, 자투리 천(또는 팥·쌀 조금)',
          steps: ['두꺼운 면이나 부드러운 수면바지 천을 손목 받침 길이(30×14cm)로 자릅니다.', '반으로 접어 양끝을 꿰맨 뒤 겉으로 뒤집고 자투리 솜이나 마른 잡곡을 채웁니다.', '남은 입구를 꿰매 마감하면 장시간 타이핑 시 손목 피로를 덜어 줍니다.']
        },
        {
          id: 'cloth-bowl-cover',
          title: '랩(비닐) 대신 씌우는 고무줄 그릇 면 덮개',
          difficulty: '보통 · 15분',
          materials: '깨끗한 얇은 순면 셔츠 조각, 가위, 바늘과 실, 얇은 고무줄',
          steps: ['자주 쓰는 반찬 그릇보다 지름이 6cm 넓은 원형으로 깨끗한 면 천을 자릅니다.', '가장자리 1cm를 안으로 접어 꿰매면서 가는 고무줄을 끼워 주름지게 묶습니다.', '일회용 랩 대신 그릇에 씌워 먼지를 막거나 발효 반죽 덮개로 반복 사용합니다.']
        },
        {
          id: 'cloth-ice-pack-sleeve',
          title: '아이스팩·얼음팩 결로 흡수 패브릭 파우치',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위 (안 쓰는 긴 양말 또는 소매)',
          steps: ['두꺼운 스포츠 양말이나 면 긴팔 소매를 아이스팩 크기에 맞게 자릅니다.', '냉동실에서 꺼낸 아이스팩에 끼워 도시락 가방에 넣거나 냉찜질 시 피부에 댑니다.', '겉에 맺히는 물방울을 흡수해 가방 안이 젖지 않고 동상도 막아 줍니다.']
        },
        {
          id: 'cloth-dust-cover',
          title: '선풍기·가전제품 계절 보관 먼지 커버',
          difficulty: '매우 쉬움 · 2분',
          materials: '고무줄 또는 집게',
          steps: ['여름이 끝난 선풍기 날개 머리 부분이나 프린터 위에 큰 티셔츠를 씌웁니다.', '아래쪽 티셔츠 자락을 고무줄이나 집게로 가볍게 오므려 묶어 둡니다.', '커다란 일회용 비닐 덮개를 쓰지 않고도 먼지를 깔끔하게 막습니다.']
        },
        {
          id: 'cloth-eye-pillow',
          title: '팥·쌀 채운 재사용 안구 온찜질 팩',
          difficulty: '보통 · 20분',
          materials: '가위, 바늘과 실, 팥 또는 현미 한 컵(순면 원단만 사용)',
          steps: ['화학적 염료나 합성섬유가 없는 부드러운 순면 셔츠를 22×10cm 두 장으로 자릅니다.', '세 면을 꿰매 뒤집은 뒤 마른 팥을 넣고 마지막 한 변을 튼튼히 꿰맵니다.', '전자레인지에 30초씩 짧게 데워 눈이나 어깨 찜질용으로 씁니다(과열 주의).']
        },
        {
          id: 'cloth-work-apron',
          title: '원예·청소용 헌 셔츠 앞치마로 전환',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['소매가 낡거나 깃이 해진 큰 남방·티셔츠를 버리지 않고 청소·분갈이 전용 옷으로 둡니다.', '옷 위에 바로 걸쳐 입거나 앞치마처럼 허리춤에 소매를 묶어 씁니다.', '청소 중 락스나 페인트가 일상복에 튀어 옷을 새로 사야 하는 낭비를 막습니다.']
        },
        {
          id: 'cloth-braided-rug',
          title: '여러 겹 땋아 꿰맨 현관·화장실 앞 발 매트',
          difficulty: '어려움 · 40분',
          materials: '낡은 티셔츠 여러 벌, 가위, 두꺼운 바늘과 실',
          steps: ['헌 티셔츠들을 5cm 폭 긴 줄로 자른 뒤 세 줄씩 길게 땋아 긴 끈을 만듭니다.', '땋은 줄을 바닥에 놓고 동심원 달팽이 모양으로 돌돌 말아 나갑니다.', '줄의 옆면끼리 굵은 실로 튼튼히 연결해 꿰매면 물 흡수가 좋은 발 매트가 됩니다.']
        },
        {
          id: 'cloth-cushion-stuffing',
          title: '꺼진 쿠션·인형 속 채우는 패브릭 충전재',
          difficulty: '쉬움 · 10분',
          materials: '가위',
          steps: ['세탁해서 말린 뒤 기부가 어려운 낡은 니트나 티셔츠를 2×2cm 조각으로 잘게 자릅니다.', '납작하게 꺼진 거실 쿠션이나 등받이 지퍼를 열어 솜 사이에 채워 넣습니다.', '탄력이 살아나 새 쿠션 솜을 구매하지 않고도 오래 쓸 수 있습니다.']
        },
        {
          id: 'cloth-hang-straps',
          title: '청바지 허리 벨트 고리 떼어 만든 수건 걸이',
          difficulty: '쉬움 · 10분',
          materials: '가위, 실과 바늘',
          steps: ['헌 청바지 허리춤에 달린 튼튼한 벨트 고리 4~5개를 가위로 깔끔히 떼어 냅니다.', '고리가 떨어졌거나 없는 주방 행주·수건 모서리에 손바느질로 달아 줍니다.', '후크에 걸기 편해져 건조와 위생 관리가 한결 수월해집니다.']
        },
        {
          id: 'cloth-furniture-socks',
          title: '짜개진 짝 잃은 양말로 만든 의자 다리 소음 방지 커버',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['구멍 나거나 한 짝만 남은 두꺼운 수면·등산 양말을 준비합니다.', '식탁 의자 네 다리 끝에 양말을 씌우고 흘러내리면 발목 고무줄 부분을 한 번 접습니다.', '의자를 끌 때 나는 긁힘 소음과 마루 바닥 찍힘을 즉시 줄여 줍니다.']
        },
        {
          id: 'cloth-oil-rag-wrap',
          title: '자전거·캠핑 금속 공구 녹 방지 기름칠 천',
          difficulty: '매우 쉬움 · 3분',
          materials: '식용유 또는 방청유 소량',
          steps: ['보풀 없는 헌 면 천 한 조각에 오일을 소량 묻혀 둡니다.', '비가 온 뒤 물기를 닦아낸 자전거 체인이나 원예 가위 날을 가볍게 문질러 줍니다.', '얇은 유막이 생겨 금속 도구가 녹슬어 버려지는 것을 막습니다.']
        },
        {
          id: 'cloth-denim-coaster',
          title: '청바지 바짓단 자투리로 만든 시접 튼튼한 컵받침',
          difficulty: '쉬움 · 15분',
          materials: '가위, 실과 바늘',
          steps: ['청바지 아랫단을 자른 뒤 남은 10×10cm 정사각 두 장을 겹칩니다.', '가장자리 1cm 안쪽을 둘러 박음질하고 끝부분 실밥을 살짝 풀어 빈티지 느낌을 줍니다.', '물세탁이 가능하고 튼튼해 오래 쓸 수 있는 차·커피 받침이 됩니다.']
        },
        {
          id: 'cloth-moving-wrap',
          title: '이사·짐 쌀 때 그릇 감싸는 친환경 완충 보자기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['버리려던 큰 티셔츠, 스웨터, 얇은 가디건을 깨끗이 빨아 쌓아 둡니다.', '이사할 때 에어캡이나 신문지 대신 접시와 유리잔 사이마다 한 벌씩 끼워 쌉니다.', '짐을 푼 뒤에도 옷이 필요한 용도에 맞춰 정리하거나 기부·폐기할 수 있습니다.']
        },
        {
          id: 'cloth-card-pouch',
          title: '셔츠 소매 버튼 부분 활용한 이어폰·동전 파우치',
          difficulty: '보통 · 15분',
          materials: '가위, 실과 바늘 (단추 있는 셔츠 소매 끝부분)',
          steps: ['드레스셔츠나 데님 셔츠 소매 끝의 단추·트임 부위 위쪽 12cm 길이로 잘라 냅니다.', '소매를 뒤집어 자른 아래 단면을 일자로 꿰매 바닥을 막아 줍니다.', '원래 달려 있던 소매 단추를 여닫이 뚜껑처럼 잠그면 앙증맞은 파우치가 됩니다.']
        },
        {
          id: 'cloth-bag-handle-pad',
          title: '무거운 장바구니 손잡이 손 아픔 방지 천 감개',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위, 찍찍이 또는 단추(선택: 매듭 묶기 가능)',
          steps: ['두꺼운 맨투맨이나 수건 띠를 손바닥 너비만큼 직사각형으로 자릅니다.', '무거운 비닐·장바구니 끈을 가운데 모아 천 조각으로 감싼 뒤 끈이나 단추로 고정합니다.', '손가락이 파고드는 통증을 줄여 다회용 장바구니를 더 편하게 들 수 있습니다.']
        },
        {
          id: 'cloth-pet-collar-bow',
          title: '화사한 체크·무늬 자투리 천으로 만든 미니 리본',
          difficulty: '쉬움 · 10분',
          materials: '가위, 실과 바늘, 머리핀 또는 목줄 고리',
          steps: ['원피스나 셔츠의 예쁜 무늬 천을 12×8cm로 잘라 사방을 안으로 접어 꿰맵니다.', '가운데를 주름 잡아 다른 실이나 작은 천 띠로 감아 나비 리본 모양을 잡습니다.', '뒷면에 헤어핀이나 반려동물 목줄에 끼울 고무줄을 달아 포인트 소품으로 씁니다.']
        }
      ]
    },
    {
      id: 'styrofoam',
      name: '스티로폼 (EPS)',
      aliases: ['스티로폼', '스치로폼', '아이스박스', '과일망', '포장완충재'],
      category: '스티로폼류',
      material: '발포폴리스티렌(EPS)',
      recycleType: 'recycle',
      badgeText: '스티로폼류 (이물질 제거)',
      popular: true,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '부피·밀도 편차로 단일 계수 미산정',
      co2Source: null,
      recycling: {
        method: '테이프, 송장 스티커, 음식물 흔적을 모두 제거한 깨끗한 흰색 스티로폼만 스티로폼 수거함에 배출합니다.',
        rinse: '생선·김치 국물 등 오염이 묻었을 경우 깨끗이 씻어 말립니다. 붉은 물이 배어 지워지지 않으면 일반쓰레기입니다.',
        parts: '아이스박스 뚜껑의 비닐 테이프, 손잡이 끈, 송장 스티커를 꼭 떼어내 주세요.',
        isTrash: '깨끗한 흰색은 재활용 / 유색·코팅·오염 스티로폼·컵라면 용기(오염 시)는 일반쓰레기',
        caution: '건축용 단열재 스티로폼, 과일 포장용 얇은 폼망, 색깔 있는 스티로폼은 재활용 선별이 어려워 종량제봉투에 버립니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'styro-planter',
          title: '베란다 보온 화분 덮개·모종 상자',
          difficulty: '쉬움 · 10분',
          materials: '송곳, 배양토(또는 신문지)',
          steps: ['겨울철 냉해에 약한 화분을 깨끗한 스티로폼 상자 안에 넣어 외부 한기를 막습니다.', '모종 상자로 쓸 때는 바닥 모서리에 송곳으로 작은 배수 구멍을 3~4개 뚫어 줍니다.', '흙을 채우고 상추·시금치를 심으면 가벼워 옮기기 편한 베란다 화단이 됩니다.']
        },
        {
          id: 'styro-cooler',
          title: '장보기·피크닉용 트렁크 아이스박스',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['뚜껑이 꼭 맞고 균열 없는 깨끗한 흰색 스티로폼 박스를 씻어 말립니다.', '차량 트렁크나 현관에 보관했다가 신선식품 장보기·나들이 보냉함으로 씁니다.', '아이스팩과 함께 쓰면 별도 하드 아이스박스 없이도 냉기가 오래 유지됩니다.']
        },
        {
          id: 'styro-cushion-pad',
          title: '택배·이사 시 파손품 고정 완충 블록',
          difficulty: '매우 쉬움 · 5분',
          materials: '커터칼(부스러기 주의)',
          steps: ['판형이나 모서리형 완충 스티로폼을 보낼 물건 틈새 크기에 맞춰 자릅니다.', '신문지 위에서 자른 뒤 부스러기를 털어내어 상자 빈 공간을 단단히 메웁니다.', '그릇, 모니터, 작은 가전을 안전하게 고정해 파손을 막습니다.']
        },
        {
          id: 'styro-seed-tray',
          title: '원예 흙·마사토·모종삽 보관 정리 상자',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['베란다 한쪽 바닥에 깨끗한 스티로폼 상자를 놓습니다.', '마사토, 펄라이트, 화분 받침대, 모종삽 등을 한데 담아 보관합니다.', '물기가 묻거나 흙이 쏟아져도 가볍게 씻어 말리면 베란다가 어지럽지 않습니다.']
        },
        {
          id: 'styro-floating-hydro',
          title: '스티로폼 뚜껑 부유식 수경재배 판',
          difficulty: '보통 · 15분',
          materials: '커터칼, 상추·미나리 모종 스펀지(또는 작은 구멍 뚫은 요거트컵)',
          steps: ['스티로폼 상자 몸통에 물과 양액을 채우고 평평한 뚜껑에 지름 3~4cm 구멍을 간격 맞춰 뚫습니다.', '구멍마다 식물 뿌리가 물에 살짝 닿도록 스펀지나 컵을 끼워 물 위에 띄웁니다.', '물이 줄어들어도 판이 함께 내려가 뿌리가 마르지 않는 간편 수경 장치가 됩니다.']
        },
        {
          id: 'styro-paint-stamp',
          title: '조각 도안 눌러 찍는 판화 스탬프 블록',
          difficulty: '쉬움 · 10분',
          materials: '볼펜, 수성 물감, 도화지',
          steps: ['매끈한 흰색 스티로폼 판을 8×8cm 크기로 잘라 줍니다.', '끝이 뭉툭한 볼펜이나 이쑤시개로 표면을 꾹 눌러 나뭇잎이나 글씨를 움푹 새깁니다.', '물감을 발라 종이·엽서에 찍으면 볼펜 자국만 하얗게 남는 판화 작품을 만듭니다.']
        },
        {
          id: 'styro-pin-board',
          title: '메모·단추·공예 핀 임시 꽂이 보드',
          difficulty: '쉬움 · 10분',
          materials: '남은 패브릭이나 예쁜 종이, 양면테이프',
          steps: ['가전 포장에 들어 있던 두껍고 단단한 사각 스티로폼 판을 책상 크기로 다듬습니다.', '부스러기가 떨어지지 않게 겉면에 자투리 천이나 종이를 감싸 테이프로 붙입니다.', '압정이나 시침핀이 부드럽게 들어가므로 일정 메모나 액세서리 핀 보드로 씁니다.']
        },
        {
          id: 'styro-window-draft',
          title: '안 쓰는 창틀·베란다 문 틈새 단열 막음판',
          difficulty: '쉬움 · 10분',
          materials: '커터칼, 마스킹 테이프',
          steps: ['겨울철 찬바람이 새어 들어오는 안 쓰는 작은 창문 안쪽 길이를 잽니다.', '두꺼운 판형 스티로폼을 틈 크기에 딱 맞게 잘라 절단면을 테이프로 감쌉니다.', '창문 틈새에 끼워 넣으면 실내 난방 열 손실을 줄여 결로와 냉기를 완화합니다.']
        },
        {
          id: 'styro-cold-floor-mat',
          title: '차가운 베란다·작업실 발 밑 단열 깔개',
          difficulty: '매우 쉬움 · 3분',
          materials: '두꺼운 박스(덧댈 시)',
          steps: ['크고 납작한 스티로폼 뚜껑이나 두꺼운 판을 책상·싱크대 앞 바닥에 놓습니다.', '부서지지 않게 위에 낡은 돗자리 조각이나 종이박스를 한 겹 얹습니다.', '장시간 서 있거나 앉아 있을 때 바닥 냉기가 올라오는 것을 막아 줍니다.']
        },
        {
          id: 'styro-cat-shelter',
          title: '유기·길고양이 겨울 한파 대피 보온 집',
          difficulty: '보통 · 20분',
          materials: '커터칼, 방수 테이프, 낡은 수건 또는 담요(솜이불 제외)',
          steps: ['큰 스티로폼 박스 한쪽 옆면에 고양이가 들락날락할 15cm 원형 구멍을 뚫습니다.', '빗물이 스며들지 않도록 상자 이음새와 윗면을 방수 테이프로 여러 번 감쌉니다.', '바닥에 낡은 담요나 신문지를 깔아 두고, 봄철이 되면 책임지고 다시 수거·정리합니다.']
        },
        {
          id: 'styro-tank-pad',
          title: '어항·무거운 유리 진열장 아래 충격 흡수 패드',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위 또는 커터칼',
          steps: ['고밀도 납작 스티로폼 판을 어항 바닥과 같은 직사각형으로 자릅니다.', '선반 위에 스티로폼을 먼저 깔고 그 위에 물 채운 어항을 올립니다.', '바닥의 미세한 기울어짐을 흡수해 어항 밑면 유리에 금이 가는 것을 막습니다.']
        },
        {
          id: 'styro-drainage-chunk',
          title: '깊은 대형 화분 배수·무게 경량화 바닥재',
          difficulty: '매우 쉬움 · 5분',
          materials: '추가 준비물 없음 (관엽·관상용 화분만)',
          steps: ['깊이가 너무 깊은 대형 실외/베란다 관상 화분 바닥에 스티로폼 조각을 1/4 채웁니다.', '그 위에 배수망과 흙을 얹고 식물을 심습니다(부직포로 흙과 분리하면 뒤처리가 쉽습니다).', '흙 사용량을 줄이고 배수가 잘 되며 화분이 훨씬 가벼워져 옮기기 쉬워집니다.']
        },
        {
          id: 'styro-ornament-tray',
          title: '계절 유리 장식·알전구 엉킴 방지 보관함',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['뚜껑이 있는 깨끗한 스티로폼 상자 안에 깨지기 쉬운 크리스마스 볼이나 알전구를 담습니다.', '상자 내부 구멍이나 홈에 소품을 끼우면 다음 해 꺼낼 때까지 파손 없이 보관됩니다.']
        },
        {
          id: 'styro-bump-guard',
          title: '창고·가구 날카로운 모서리 임시 보호 가드',
          difficulty: '쉬움 · 5분',
          materials: '마스킹 테이프',
          steps: ['전자제품 포장재에 딸려 오는 L자형 스티로폼 코너 보호대를 버리지 않습니다.', '이사 중 문틀이나 아이가 부딪히기 쉬운 창고 선반 모서리에 테이프로 고정합니다.']
        },
        {
          id: 'styro-nail-dry-block',
          title: '작은 공예품 채색·글루건 건조용 꽂이 스탠드',
          difficulty: '매우 쉬움 · 3분',
          materials: '이쑤시개 또는 나무꼬치',
          steps: ['작은 피규어나 나무 구슬을 색칠한 뒤 손에 묻어 말리기 애매할 때 활용합니다.', '꼬치에 소품을 끼운 채 두꺼운 폐스티로폼 판에 꽂아 세우면 사방이 고르게 마릅니다.']
        },
        {
          id: 'styro-ferment-box',
          title: '일정한 온도 유지용 수제 요거트·반죽 보온 상자',
          difficulty: '매우 쉬움 · 5분',
          materials: '따뜻한 물 담은 페트병(또는 유리병) 1개',
          steps: ['깨끗하고 냄새 없는 두꺼운 스티로폼 상자 안에 발효할 반죽 그릇이나 요거트 병을 넣습니다.', '옆에 60℃ 정도 따뜻한 물을 채운 페트병을 함께 세우고 뚜껑을 닫습니다.', '단열 효과가 뛰어나 전기 발효기 없이도 몇 시간 동안 일정 온도를 유지합니다.']
        }
      ]
    },
    {
      id: 'receipt',
      name: '영수증 (감열지)',
      aliases: ['영수증', '카드영수증', '대기표', '감열지', '종이영수증'],
      category: '일반쓰레기',
      material: '감열지(화학코팅 종이)',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (종량제봉투)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '재활용 불가 품목 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '종이류로 배출하지 말고 일반쓰레기(종량제봉투)에 버려야 합니다.',
        rinse: '세척이 필요하지 않습니다.',
        parts: '부속품이 없으며 구기거나 파쇄하여 일반쓰레기로 배출합니다. (개인정보 확인 시 주의)',
        isTrash: '일반쓰레기(종량제봉투) 배출 필수',
        caution: '영수증은 특수 감열 약품(비스페놀류 등)이 코팅되어 있어 일반 종이와 함께 재활용할 수 없습니다. 전자영수증을 신청하면 폐기물을 줄일 수 있습니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [],
      notRecommendedReason: '감열지 영수증에는 화학 코팅 성분이 포함되어 있어 공예·생활 재사용을 권장하지 않습니다. 대신 모바일·전자영수증 받기를 실천해 보세요!'
    },
    {
      id: 'toothbrush',
      name: '칫솔',
      aliases: ['헌칫솔', '플라스틱칫솔', '대나무칫솔', '칫솔'],
      category: '일반쓰레기',
      material: '복합재질(플라스틱+나일론모)',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (복합재질)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '복합재질 일반쓰레기 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '플라스틱 손잡이와 나일론·고무 칫솔모 등 여러 재질이 섞여 있어 일반쓰레기(종량제봉투)로 배출합니다. (별도 수거 캠페인 참여 시 제외)',
        rinse: '치약 잔여물이 남지 않게 가볍게 헹궈 말린 뒤 버려주세요.',
        parts: '손잡이와 칫솔모가 결합된 복합재질이라 가정에서 분리가 어렵습니다.',
        isTrash: '일반쓰레기(종량제봉투) 배출',
        caution: '재질 표기가 플라스틱으로 보이더라도 작은 크기의 복합재질은 선별장에서 재활용되지 않습니다.',
        source: '한국소비자원·환경부 분리배출 안내'
      },
      reuse: [
        {
          id: 'brush-grout',
          title: '창틀·타일 줄눈 틈새 전용 청소솔',
          difficulty: '매우 쉬움 · 3분',
          materials: '뜨거운 물(소독용)',
          steps: ['다 쓴 칫솔을 뜨거운 물에 1분 담가 헹군 뒤 욕실·베란다 청소 전용으로 구분해 둡니다.', '타일 줄눈, 변기 나사 부위, 창문 레일 틈새에 물이나 세제를 묻혀 문지릅니다.', '구강·식기에는 절대 다시 사용하지 않고 일반 청소 용도로만 씁니다.']
        },
        {
          id: 'brush-keyboard',
          title: '키보드·선풍기 망 마른 먼지 털이 솔',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 씻어 물기가 전혀 남지 않게 바짝 말린 헌 칫솔을 준비합니다.', '마른 상태에서 키보드 키캡 사이, 선풍기 날개 망, 리모컨 틈새 먼지를 털어냅니다.']
        },
        {
          id: 'brush-sneaker',
          title: '운동화 밑창·고무 테두리 얼룩 세척 솔',
          difficulty: '매우 쉬움 · 2분',
          materials: '베이킹소다 또는 중성세제',
          steps: ['마른 솔에 물과 베이킹소다 반죽 또는 세제를 묻힙니다.', '운동화 흰 고무 테두리와 바닥 홈에 낀 흙을 문질러 닦아냅니다.']
        },
        {
          id: 'brush-craft',
          title: '가스레인지 기름때용 베이킹소다 반죽 도포 솔',
          difficulty: '매우 쉬움 · 2분',
          materials: '베이킹소다, 물',
          steps: ['베이킹소다와 물을 2:1로 섞은 반죽을 헌 칫솔에 듬뿍 묻힙니다.', '가스레인지 버너 주변이나 후드 틈새에 구석구석 발라 10분 불린 뒤 행주로 닦습니다.']
        },
        {
          id: 'brush-stain-pretreat',
          title: '와이셔츠 목·소매 찌든 때 빨래 애벌 솔',
          difficulty: '매우 쉬움 · 2분',
          materials: '세탁세제 또는 비누',
          steps: ['세탁 전 셔츠 깃과 소매 끝 얼룩에 세탁세제를 한 방울 떨어뜨립니다.', '부드러운 모의 헌 칫솔로 결을 따라 살살 문질러 거품을 낸 뒤 세탁기에 넣습니다.']
        },
        {
          id: 'brush-bike-chain',
          title: '자전거 체인·도어락·자물쇠 틈새 기름때 솔',
          difficulty: '매우 쉬움 · 3분',
          materials: '마른 헌 천',
          steps: ['두 개의 헌 칫솔 머리끼리 마주 보게 두거나 고무줄로 묶어 씁니다.', '자전거 체인이나 문틀 자물쇠 홈에 낀 검은 먼지와 굳은 기름때를 긁어냅니다.']
        },
        {
          id: 'brush-grater-drain',
          title: '싱크대 배수구 거름망·물마개 틈새 솔',
          difficulty: '매우 쉬움 · 2분',
          materials: '주방세제 또는 구연산수',
          steps: ['식기 세척용 수세미와 확실히 구분해 싱크대 구석에 꽂아 둡니다.', '배수구 거름망의 촘촘한 구멍과 실리콘 패킹 주변 물때만 전담해 닦습니다.']
        },
        {
          id: 'brush-paint-splatter',
          title: '미술·수채화 밤하늘 별빛 흩뿌리기 공예 솔',
          difficulty: '매우 쉬움 · 3분',
          materials: '물감, 도화지',
          steps: ['마른 헌 칫솔 끝에 흰색이나 노란색 물감을 살짝 묻힙니다.', '종이 위에서 손가락으로 칫솔모를 튕겨 별빛·눈 내리는 점 효과를 냅니다.']
        },
        {
          id: 'brush-velcro-clean',
          title: '찍찍이(벨크로)·빗 속에 낀 머리카락 긁어내기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['칫솔모가 단단한 헌 칫솔로 머리빗의 빗살 사이를 아래에서 위로 쓸어 올립니다.', '운동화·점퍼 찍찍이에 붙은 보풀과 실밥도 칫솔모로 긁으면 쉽게 빠집니다.']
        },
        {
          id: 'brush-angled-pipe',
          title: '열로 꺾어 만드는 변기 테두리·병 목 안쪽 청소솔',
          difficulty: '보통 · 5분',
          materials: '뜨거운 물 한 컵 (라이터 직화 금지)',
          steps: ['칫솔 목 부분만 뜨거운 물(80℃ 이상)에 30초 담가 플라스틱이 부드러워지게 합니다.', '원하는 각도(약 60~90도)로 조심히 구부린 뒤 찬물에 식혀 모양을 고정합니다.', '변기 안쪽 숨은 턱이나 좁은 병 입구 모서리를 닦을 때 사용합니다.']
        }
      ]
    },
    {
      id: 'ceramics-broken-glass',
      name: '도자기·사기그릇·깨진 유리',
      aliases: ['도자기', '사기그릇', '머그컵', '접시', '깨진유리', '유리컵', '거울'],
      category: '일반쓰레기/특수마대',
      material: '도자기·특수유리',
      recycleType: 'trash',
      badgeText: '재활용 불가 (불연성/종량제)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '재활용 불가 품목 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '유리병 수거함에 절대 넣지 마세요! 소량은 신문지·박스로 두껍게 감싸 종량제봉투에 버리고, 다량일 경우 지자체 불연성 폐기물 전용마대(특수규격마대)에 배출합니다.',
        rinse: '음식물만 가볍게 헹궈 물기를 제거합니다.',
        parts: '손잡이나 뚜껑 등 분리 가능한 부속품은 재질별로 뺍니다.',
        isTrash: '일반쓰레기(소량 종량제) 또는 불연성 마대',
        caution: '도자기·내열유리·거울은 일반 유리병과 녹는 온도가 달라 한 조각만 섞여도 유리 재활용 공정 전체에 불량이 생깁니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [],
      notRecommendedReason: '깨지거나 이가 나간 도자기·유리는 날카로운 파편에 베일 위험이 있어 재사용을 권장하지 않습니다. 신문지나 두꺼운 종이로 감싸 안전하게 배출해 주세요.'
    },
    {
      id: 'paper-cup',
      name: '코팅된 종이컵',
      aliases: ['종이컵', '테이크아웃컵', '커피종이컵'],
      category: '종이팩류/일반쓰레기',
      material: '종이+PE 내부코팅',
      recycleType: 'trash',
      badgeText: '소량·오염 시 일반쓰레기',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '배출 경로 차이로 산정 제외',
      co2Source: null,
      recycling: {
        method: '음료가 묻어 있거나 소량만 발생한 종이컵은 일반쓰레기(종량제봉투)로 버립니다. 깨끗이 헹궈 다량으로 모아 종이팩 전용 수거함에 배출할 때만 재활용이 원활합니다.',
        rinse: '종이팩 수거함으로 모을 때는 물로 헹구어 말려 겹쳐서 배출해야 합니다.',
        parts: '플라스틱 뚜껑(PS/PP)과 컵홀더(종이), 빨대(일반쓰레기)는 반드시 분리합니다.',
        isTrash: '일반 가정 소량·오염 시 일반쓰레기 / 깨끗이 모은 경우 종이팩류',
        caution: '일반 신문지·책자 등 종이류에 섞으면 내부 비닐 코팅 때문에 재활용 공정을 방해합니다.',
        source: '환경부·한국소비자원 분리배출 안내'
      },
      reuse: [
        {
          id: 'pcup-sprout',
          title: '새싹·씨앗 발아용 미니 모종포트',
          difficulty: '쉬움 · 5분',
          materials: '이쑤시개, 상토, 씨앗',
          steps: ['깨끗이 씻어 말린 종이컵 바닥에 이쑤시개로 물빠짐 구멍을 2~3개 작게 뚫습니다.', '흙을 담고 바질이나 방울토마토 씨앗을 심어 창가에서 키웁니다.', '모종이 자란 뒤 컵 옆면을 가위로 찢어 본 화분에 쉽게 옮겨 심습니다.']
        },
        {
          id: 'pcup-parts',
          title: '작업 중 작은 나사·부품 임시 분류 컵',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['가구 조립이나 바느질·만들기를 할 때 깨끗이 말린 종이컵 여러 개를 놓습니다.', '나사, 단추, 구슬 크기가 헷갈리지 않게 컵마다 나누어 담고 유성펜으로 이름을 적습니다.']
        },
        {
          id: 'pcup-cable-wrap',
          title: '이어폰·충전 케이블 돌돌이 보관 컵',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['건조한 종이컵 입구 테두리 양쪽에 폭 1cm 깊이의 작은 V자 홈을 냅니다.', '말아 둔 이어폰이나 짧은 충전선을 컵 안에 넣거나 홈에 끼워 서랍 속 엉킴을 막습니다.']
        },
        {
          id: 'pcup-gift',
          title: '마른 간식·소품 나눔 미니 포장 컵',
          difficulty: '쉬움 · 5분',
          materials: '가위, 마스킹 테이프',
          steps: ['물기 없는 새것처럼 깨끗한 종이컵 안에 포장된 사탕이나 작은 선물을 넣습니다.', '컵 윗부분을 1.5cm 간격으로 6~8군데 가위질해 안쪽으로 번갈아 접어 뚜껑을 만듭니다.', '접힌 윗면에 마스킹 테이프를 붙여 예쁘게 마감합니다.']
        },
        {
          id: 'pcup-paint-water',
          title: '수채화·아크릴 물감 붓 세척 컵',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['내부 PE 코팅 덕분에 물에 금방 풀리지 않는 특성을 활용합니다.', '물감 작업 시 두 개에 물을 채워 하나는 1차 헹굼용, 하나는 깨끗한 헹굼용으로 씁니다.']
        },
        {
          id: 'pcup-ice-pillar',
          title: '아이스박스용 원통형 큰 얼음 덩어리 틀',
          difficulty: '매우 쉬움 · 2분(냉동 별도)',
          materials: '물',
          steps: ['깨끗이 씻은 종이컵에 정수물을 80% 채워 냉동실에 똑바로 세워 얼립니다.', '야외 나들이 시 종이컵을 찢어 벗겨내면 크고 오래 녹는 얼음 블록으로 쓸 수 있습니다.']
        },
        {
          id: 'pcup-acoustic-speaker',
          title: '전력 없이 소리 키워주는 스마트폰 음향 확성 거치대',
          difficulty: '쉬움 · 5분',
          materials: '빈 종이컵 2개, 휴지 심지 1개, 커터칼',
          steps: ['휴지 심지 가운데에 스마트폰 아래쪽 스피커가 쏙 들어갈 직사각 구멍을 팝니다.', '두 종이컵 옆면에 휴지 심지 지름과 같은 둥근 구멍을 파고 양끝에 끼웁니다.', '나팔 효과로 야외나 설거지 중 전력 소모 없이 소리를 또렷하게 키워 줍니다.']
        },
        {
          id: 'pcup-soil-scoop',
          title: '화분 분갈이 흙·비료·사료 계량 삽',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['사용 후 씻어 완전히 건조한 튼튼한 종이컵을 베란다 흙 봉투 안에 넣어 둡니다.', '분갈이할 때 컵 테두리를 살짝 구부려 좁은 화분 틈에 흙을 흘리지 않고 부어 줍니다.']
        },
        {
          id: 'pcup-desk-mini-bin',
          title: '책상 위 지우개·연필 부스러기 미니 휴지통',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['한 번 쓰고 깨끗이 말린 종이컵을 책상 구석에 세워 둡니다.', '공부 중 나오는 연필 깎이 찌꺼기나 지우개 가루, 과자 부스러기를 모아 비웁니다.']
        },
        {
          id: 'pcup-deodorizer-pot',
          title: '커피 찌꺼기·베이킹소다 넣은 옷장·신발장 탈취 컵',
          difficulty: '매우 쉬움 · 3분',
          materials: '말린 커피찌꺼기(또는 베이킹소다), 키친타월·고무줄',
          steps: ['완전 건조된 종이컵 안에 바싹 말린 원두 찌꺼기나 베이킹소다를 절반 담습니다.', '입구를 한지나 키친타월로 덮고 고무줄로 감아 넘어져도 쏟지 않게 합니다.', '신발장 구석에 세워 두면 습기와 냄새를 함께 잡아 줍니다.']
        },
        {
          id: 'pcup-garlic-keep',
          title: '깐 마늘·쪽파 물기 날려 보관하는 컵 덮개',
          difficulty: '매우 쉬움 · 2분',
          materials: '키친타월',
          steps: ['건조한 종이컵 바닥에 키친타월을 깔고 자투리 쪽파나 남은 마늘 몇 알을 담습니다.', '코팅이 내부 수분을 조절해 비닐 없이도 며칠간 신선하게 세워 보관할 수 있습니다.']
        },
        {
          id: 'pcup-string-phone',
          title: '아이와 함께하는 실전화기·발사 놀이 컵',
          difficulty: '쉬움 · 10분',
          materials: '종이컵 2개, 면실(또는 마끈) 3~4m, 이쑤시개 조각 2개',
          steps: ['두 종이컵 바닥 가운데에 이쑤시개로 작은 구멍을 뚫어 긴 실의 양끝을 끼웁니다.', '안쪽 실 끝에 짧은 이쑤시개 막대를 묶어 빠지지 않게 고정합니다.', '실을 팽팽히 당겨 소리가 실을 타고 전달되는 원리 놀이 장난감으로 활용합니다.']
        },
        {
          id: 'pcup-cupcake-collar',
          title: '케이크·디저트 위 미니 촛불 방풍·촛농 막이 커버',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['종이컵 바닥 가운데에 굵은 생일 초나 티라이트가 들어갈 작은 구멍을 뚫습니다.', '야외 바람 부는 날 초 위에 끼우면 불이 꺼지지 않고 촛농이 바닥에 떨어지는 것도 막습니다.']
        },
        {
          id: 'pcup-stack-organizer',
          title: '화장대·필통 속 립스틱·립밤·브러시 분리 컵',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위(높이 조절 시)',
          steps: ['크기가 비슷한 깨끗한 종이컵 3~4개를 원하는 높이로 잘라 서랍 안에 꽂습니다.', '짧은 립밤, 면봉, 가위 등이 서랍 안에서 섞여 넘어지는 것을 막아 줍니다.']
        }
      ]
    },
    {
      id: 'ice-pack',
      name: '아이스팩',
      aliases: ['아이스팩', '보냉팩', '젤아이스팩', '물아이스팩'],
      category: '일반쓰레기/전용수거함',
      material: '고흡수성수지(젤) 또는 물',
      recycleType: 'trash',
      badgeText: '젤형: 일반쓰레기 / 물형: 비닐류',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '산정 제외',
      co2Source: null,
      recycling: {
        method: '젤 형태(고흡수성수지) 아이스팩은 절대 뜯어서 하수구에 버리지 말고 통째로 일반쓰레기(종량제봉투) 또는 지자체 아이스팩 전용 수거함에 넣습니다. 100% 물 아이스팩은 가위로 잘라 물을 버린 뒤 껍질만 비닐류로 배출합니다.',
        rinse: '물 아이스팩의 껍질만 비닐로 버릴 때 물기를 털어주세요.',
        parts: '포장 비닐과 내부 충전재 종류(물 vs 젤)를 겉면 표기에서 먼저 확인하세요.',
        isTrash: '젤(SAP) 아이스팩은 일반쓰레기 (하수구 투기 절대 금지)',
        caution: '젤 아이스팩의 고흡수성수지는 미세플라스틱의 일종으로, 싱크대·변기에 버리면 배관이 막히고 수질오염을 유발합니다.',
        source: '한국소비자원·환경부 아이스팩 분리배출 안내'
      },
      reuse: [
        {
          id: 'ice-shopping',
          title: '여름철 마트 장보기 보냉 가방 냉매',
          difficulty: '매우 쉬움 · 1분',
          materials: '보냉 가방 또는 에코백',
          steps: ['터지거나 새지 않는 깨끗한 아이스팩 2~3개를 냉동실 빈 공간에 상시 얼려 둡니다.', '마트나 시장에 갈 때 보냉 가방에 넣어 가면 여름에도 육류·냉동식품을 신선히 운반합니다.']
        },
        {
          id: 'ice-compress',
          title: '운동 후·열감 완화 냉찜질 팩',
          difficulty: '매우 쉬움 · 1분',
          materials: '얇은 수건 또는 면 양말',
          steps: ['피부에 직접 대면 동상 위험이 있으므로 반드시 수건이나 헌 양말로 한 겹 감쌉니다.', '발목 접질림이나 타박상, 여름철 열감이 있는 부위에 10~15분가량 대어 식혀 줍니다.']
        },
        {
          id: 'ice-lunchbox',
          title: '도시락·소풍 피크닉 식품 신선 보냉재',
          difficulty: '매우 쉬움 · 1분',
          materials: '도시락 가방',
          steps: ['소형 아이스팩이 젖는 것을 막기 위해 키친타월이나 작은 천으로 감쌉니다.', '샐러드, 김밥, 과일 도시락 옆에 세워 두어 식중독 걱정 없이 소풍을 다녀옵니다.']
        },
        {
          id: 'ice-plant-water',
          title: '100% 물 아이스팩 해동 후 화분 물주기 (젤형 금지)',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위 (반드시 "물 100%" 표기 확인)',
          steps: ['겉면에 ‘고흡수성수지(젤)’가 아닌 ‘물 100% / 생수’라고 적혀 있는지 확인합니다.', '상온에서 완전히 녹인 뒤 윗부분을 잘라 베란다 화분에 부어 주고 비닐 껍질만 비닐류로 배출합니다.']
        },
        {
          id: 'ice-freezer-fill',
          title: '빈 냉동실 공간 채워 냉기 보존·전기 절약하기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['냉동실이 비어 있을 때 문을 여닫으면 더운 공기가 들어와 전력 소모가 커집니다.', '깨끗이 닦은 아이스팩 3~4개를 냉동실 벽면·선반 구석에 채워 냉기 손실을 줄여 줍니다.']
        },
        {
          id: 'ice-pet-cooling',
          title: '한여름 반려동물 방석 밑 쿨링 매트 보조',
          difficulty: '매우 쉬움 · 2분',
          materials: '두꺼운 면 수건 또는 방석 커버',
          steps: ['반려동물이 씹어 터뜨리지 못하도록 반드시 두꺼운 방석이나 수건 여러 겹 아래에 깔아 둡니다.', '직접 닿지 않게 간접 냉기만 전달해 무더운 여름철 실내 더위를 식혀 줍니다.']
        },
        {
          id: 'ice-parcel-share',
          title: '지인에게 냉장 식품 전달·중고 보냉 배송에 다시 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '보냉 상자 또는 보냉 파우치',
          steps: ['터지지 않고 겉이 깨끗한 아이스팩은 모아서 냉동실 한 칸에 모아 둡니다.', '반찬 나눔이나 냉장 보관이 필요한 물품을 전달할 때 새 아이스팩 대신 꺼내 씁니다.']
        },
        {
          id: 'ice-local-return',
          title: '지자체·전통시장·정육점 아이스팩 수거함 반납',
          difficulty: '매우 쉬움 · 5분',
          materials: '장바구니',
          steps: ['젤 형태 아이스팩은 겉면의 물기를 깨끗이 닦아 햇볕에 잠시 말려 둡니다.', '주민센터나 아파트의 전용 수거함, 혹은 반납을 받는 주변 상점에 가져가 재순환시킵니다.']
        },
        {
          id: 'ice-fan-breeze',
          title: '선풍기 바람 앞에 두고 시원한 공기 만들기',
          difficulty: '매우 쉬움 · 2분',
          materials: '넓은 그릇 또는 물받침 트레이',
          steps: ['결로 물이 바닥에 고이지 않도록 얕은 플라스틱 용기 위에 얼린 아이스팩 2개를 올립니다.', '작은 탁상용 선풍기 바람이 나오는 쪽 앞이나 뒤에 놓아 여름철 시원한 바람을 만듭니다.']
        },
        {
          id: 'ice-power-outage',
          title: '정전·장거리 차량 이동 시 상비약·인슐린 임시 보냉',
          difficulty: '매우 쉬움 · 1분',
          materials: '보냉 파우치, 작은 수건',
          steps: ['여름철 장시간 정전이거나 차 안에서 냉장 보관 약품을 옮겨야 할 때 대비합니다.', '수건으로 감싼 아이스팩을 파우치 한쪽에 넣고 약품과 직접 닿지 않게 띄워 시원함을 유지합니다.']
        }
      ]
    },
    {
      id: 'plastic-bag',
      name: '비닐봉지·과자봉지',
      aliases: ['비닐', '비닐봉지', '과자봉지', '라면봉지', '에어캡', '뾱뾱이', '뽁뽁이'],
      category: '비닐류',
      material: 'LDPE / PP / 복합필름',
      recycleType: 'recycle',
      badgeText: '비닐류 (오염 시 일반쓰레기)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '중량·복합재질 편차로 산정 제외',
      co2Source: null,
      recycling: {
        method: '내용물을 비우고 이물질이 없도록 씻어 말린 뒤, 흩날리지 않게 투명 봉투 등에 모아 비닐류로 배출합니다.',
        rinse: '과자 부스러기나 라면 스프 가루 등을 털고, 필요 시 물로 헹궈 건조합니다.',
        parts: '상표 스티커나 영수증 등이 붙어 있다면 떼어내고 배출합니다.',
        isTrash: '깨끗하면 비닐류 / 기름·음식물 오염이 안 지워지면 일반쓰레기',
        caution: '음식물 찌꺼기가 묻은 랩(Wrap)이나 양념이 밴 비닐은 재활용이 불가하므로 종량제봉투에 버려주세요.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'bag-pouch',
          title: '삼각 접기 휴대용 미니 비닐 파우치',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['깨끗하고 구멍 없는 비닐봉지를 길쭉하게 3~4등분 세로 접기 합니다.', '아래부터 삼각형 모양이 되게 번갈아 접어 올린 뒤 손잡이 끝을 접힌 틈에 끼웁니다.', '가방 속 파우치에 넣어 두고 비 온 날 우산이나 야외 쓰레기 담을 때 꺼내 씁니다.']
        },
        {
          id: 'bag-bubble-insulation',
          title: '에어캡(뽁뽁이) 유리창 겨울 단열 시트',
          difficulty: '쉬움 · 10분',
          materials: '분무기(물), 가위',
          steps: ['택배에 들어 있던 깨끗한 에어캡을 베란다·방 창문 유리 크기에 맞게 재단합니다.', '유리창 표면에 분무기로 물을 넉넉히 뿌립니다.', '에어캡의 올록볼록한 면이 유리 쪽으로 향하게 붙이고 손바닥으로 눌러 밀착시킵니다.']
        },
        {
          id: 'bag-shoe-cover',
          title: '여행 캐리어 속 신발·젖은 옷 분리 주머니',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 매장 쇼핑 비닐이나 지퍼백을 여행 가방 한쪽에 챙깁니다.', '밑창이 더러운 여분 운동화나 물기 있는 수영복·칫솔을 담아 옷에 묻지 않게 격리합니다.']
        },
        {
          id: 'bag-parcel-filler',
          title: '공기 넣은 비닐봉지·과자봉지 택배 완충 쿠션',
          difficulty: '매우 쉬움 · 3분',
          materials: '고무줄 또는 포장 테이프',
          steps: ['깨끗이 턴 택배 폴리백이나 봉지에 입김 대신 손으로 바람을 불어 넣어 꽉 잡습니다.', '입구를 두 번 묶어 탱탱한 공기 주머니 여러 개를 만듭니다.', '택배 상자 안 물건과 벽 사이 빈 틈에 채워 흔들림과 파손을 막습니다.']
        },
        {
          id: 'bag-small-bin-liner',
          title: '욕실·책상 작은 휴지통 전용 속비닐',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['장보기 때 생긴 찢어지지 않은 손잡이 비닐봉지를 모아 둡니다.', '화장실, 화장대, 차 안의 작은 미니 휴지통 안쪽에 씌워 속봉투로 활용합니다.', '별도 소형 롤 비닐을 새로 사지 않아도 쓰레기 처리를 깔끔히 할 수 있습니다.']
        },
        {
          id: 'bag-dough-sheet',
          title: '반죽·돈가스 두드리기 논스틱 위생 시트',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위 (깨끗한 무인쇄 지퍼백·비닐만)',
          steps: ['새로 포장되어 깨끗했던 두꺼운 지퍼백 양옆을 갈라 넓은 1장 시트로 니다.', '쿠키 반죽이나 고기 덩어리 위아래에 깐 뒤 밀대로 밀거나 방망이로 두드립니다.', '도마에 양념·기름이 배지 않고 반죽도 들러붙지 않아 뒤처리가 간편합니다.']
        },
        {
          id: 'bag-paint-roller-wrap',
          title: '페인트칠 중간 붓·롤러 굳음 방지 밤새 밀봉',
          difficulty: '매우 쉬움 · 1분',
          materials: '고무줄',
          steps: ['가구·벽 페인트칠을 하루에 못 끝내고 다음 날 이어서 칠할 때 씁니다.', '붓이나 롤러를 씻지 않은 채 비닐봉지 안에 깊숙이 넣고 공기를 빼며 고무줄로 묶습니다.', '페인트 마름과 불필요한 세척 폐수를 동시에 막아 다음 날 바로 이어 칠합니다.']
        },
        {
          id: 'bag-bike-seat-cover',
          title: '비·이슬 막는 자전거 안장 방수 덮개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['작은 비닐봉지 한 장을 접어 자전거 안장 밑 틈에 끼워 보관합니다.', '야외 주차 후 비가 내릴 것 같으면 안장에 씌우고 밑에서 손잡이를 묶어 둡니다.']
        },
        {
          id: 'bag-umbrella-sleeve',
          title: '대중교통 탑승 시 젖은 우산 물뚝뚝 방지 커버',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['비 오는 날 접을 때 가방 안에 길쭉한 1회용 빵·채소 비닐봉지 한 장을 넣어 갑니다.', '지하철이나 건물 출입 시 일회용 우산 비닐을 새로 뽑지 않고 챙긴 비닐을 씌웁니다.', '귀가 후 털어 말려 우산 옆에 다시 접어 두면 일회용 우산 비닐 쓰레기가 0이 됩니다.']
        },
        {
          id: 'bag-garlic-peel-shake',
          title: '마늘·잣·어묵 양념 흔들어 버무리기 봉지',
          difficulty: '매우 쉬움 · 2분',
          materials: '깨끗한 지퍼백 또는 새 비닐',
          steps: ['깨끗하게 보관된 위생 비닐이나 지퍼백에 삶은 마늘이나 어묵·튀김과 소스를 넣습니다.', '입구를 꽉 잡은 채 10초간 위아래로 흔들어 줍니다.', '그릇 여러 개를 더럽히지 않고 양념이 골고루 묻으며 봉지도 한 번 헹궈 비닐류로 냅니다.']
        },
        {
          id: 'bag-herb-greenhouse',
          title: '모종·꺾꽂이 화분 임시 비닐 미니 온실',
          difficulty: '쉬움 · 3분',
          materials: '나무젓가락 2개, 고무줄',
          steps: ['식물 줄기를 꺾꽂이한 작은 화분 흙 가장자리에 나무젓가락 2개를 기둥처럼 꽂습니다.', '투명 비닐봉지를 화분 전체에 씌워 잎과 비닐이 닿지 않게 지붕을 만듭니다.', '아래를 고무줄로 살짝 묶어 공중 습도를 높여 주면 뿌리가 훨씬 빨리 내립니다.']
        },
        {
          id: 'bag-ice-crush-pouch',
          title: '얼음 조각·과자 부술 때 파편 튐 방지 주머니',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 지퍼백이나 튼튼한 비닐 안에 얼음이나 통견과류, 과자를 넣습니다.', '공기를 빼고 입구를 접은 뒤 위에 수건을 한 겹 얹고 밀대로 두드려 부숩니다.', '조각이 주방 사방으로 튀지 않고 원하는 굵기로 고르게 부술 수 있습니다.']
        },
        {
          id: 'bag-plarn-coaster',
          title: '비닐봉지 실(플란)으로 짠 방수 컵받침·바구니',
          difficulty: '보통 · 30분',
          materials: '색상 예쁜 비닐봉지 여러 장, 가위, 굵은 코바늘',
          steps: ['비닐봉지를 납작하게 편 뒤 손잡이와 바닥을 잘라내고 몸통을 2cm 폭 고리 여러 개로 자릅니다.', '고리 두 개씩 매듭 연결해 긴 플라스틱 실(플란) 실타래로 감아 둡니다.', '코바늘로 짧은뜨기를 반복해 둥글게 짜면 물에 젖지 않는 야외 매트나 컵받침이 됩니다.']
        },
        {
          id: 'bag-foil-reflector',
          title: '깨끗한 은박 과자봉지 활용한 창가 화분 반사판',
          difficulty: '쉬움 · 10분',
          materials: '가위, 골판지 조각, 풀 또는 양면테이프',
          steps: ['기름기 없이 물과 주방세제로 깨끗이 씻어 말린 은박 과자봉지를 넓게 펼칩니다.', '작은 상자나 골판지 판에 은박 면이 겉으로 나오게 붙입니다.', '햇빛이 약한 실내 화분 뒤에 비스듬히 세워 두어 식물이 받는 빛의 양을 늘려 줍니다.']
        },
        {
          id: 'bag-garment-dust',
          title: '외투·정장 먼지 막는 옷걸이 어깨 보호 덮개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['투명하고 큰 세탁·의류 택배 비닐봉투 바닥 중앙에 작은 구멍을 냅니다.', '옷걸이 고리가 구멍을 통과하도록 뒤집어 씌워 코트나 겨울 패딩을 덮어 둡니다.', '계절 보관 중 어깨에 먼지가 쌓이는 일을 별도 커버 구매 없이 막아 줍니다.']
        },
        {
          id: 'bag-piping-bag',
          title: '생크림·초콜릿·소스를 가늘게 짜는 간이 짤주머니',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위 (두꺼운 깨끗한 지퍼백 사용)',
          steps: ['깨끗이 씻어 말린 튼튼한 지퍼백을 컵에 걸치고 녹인 초콜릿이나 마요네즈를 한 모서리로 모읍니다.', '윗지퍼를 닫고 모서리 한쪽 끝을 2~3mm만 아주 작게 가위질합니다.', '요리 위 소스 데코레이션이나 베이킹 아이싱 작업 시 깔끔하게 짜서 쓸 수 있습니다.']
        },
        {
          id: 'bag-dog-walk-glove',
          title: '반려동물 산책 배변 수거·오염물 처리 장갑 대용',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['크기가 작거나 약간 찢어진 구멍만 아래쪽에 있는 봉지들을 모아 현관에 둡니다.', '산책 시 손에 비닐을 장갑처럼 끼워 배변을 집은 뒤 그대로 뒤집어 묶습니다.', '전용 배변 봉투 추가 구매 없이 기존 생활 비닐을 한 번 더 활용합니다.']
        },
        {
          id: 'bag-wet-sponge-travel',
          title: '젖은 면도기·비누·수세미 이동용 지퍼 파우치',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['화장품이나 소품 포장 시 나온 지퍼 달린 도톰한 폴리백을 보관해 둡니다.', '헬스장이나 캠핑장에서 쓰고 남은 젖은 비누나 샤워타월을 밀봉해 들고 옵니다.']
        },
        {
          id: 'bag-drain-hair-pull',
          title: '세면대·하수구 머리카락 뭉치 맨손 없이 줍기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['오염되어 비닐류 분리배출이 애매하거나 일반쓰레기 버릴 봉투를 손에 뒤집어 씁니다.', '욕실 배수구 덮개의 머리카락이나 음식물 거름망 찌꺼기를 손 안 대고 집습니다.', '비닐을 뒤집어 그대로 묶어 버리므로 일회용 위생장갑을 별도로 쓰지 않아도 됩니다.']
        },
        {
          id: 'bag-picnic-sheet-tape',
          title: '에어캡·두꺼운 택배 비닐 이어 붙인 습기 차단 야외 돗자리',
          difficulty: '쉬움 · 10분',
          materials: '대형 택배 비닐 또는 두꺼운 에어캡 여러 장, 박스테이프',
          steps: ['가전제품 포장에 쓰였던 넓고 두꺼운 에어캡이나 대형 비닐을 길게 펼칩니다.', '2~3장을 겹쳐 경계면을 테이프로 길게 붙여 잔디밭 습기가 안 올라오는 깔개를 만듭니다.', '위에 헌 담요나 면 보자기를 얹어 피크닉용 방수 밑판으로 씁니다.']
        },
        {
          id: 'bag-airtight-paint-lid',
          title: '페인트 통·유리병 뚜껑 고착 방지 중간 밀봉 필름',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['페인트 통이나 풀 통 뚜껑을 다시 닫을 때 페인트가 굳어 뚜껑이 안 열리곤 합니다.', '입구보다 조금 크게 자른 두꺼운 비닐 조각을 입구 위에 덮고 뚜껑을 눌러 닫습니다.', '완벽히 밀폐되면서도 다음에 뚜껑이 들러붙지 않아 훨씬 오래 열어 씁니다.']
        },
        {
          id: 'bag-bottle-neck-cushion',
          title: '액체 화장품·세제 여행 짐 쌀 때 병 입구 누수 차단',
          difficulty: '매우 쉬움 · 1분',
          materials: '가위(선택)',
          steps: ['여행용 로션·샴푸 통의 뚜껑을 열고 입구 위에 작은 비닐봉지 조각을 두 겹 올립니다.', '그 상태로 뚜껑을 꽉 돌려 잠그면 기압 차이나 흔들림에도 액체가 새지 않습니다.']
        },
        {
          id: 'bag-fuse-plastic-case',
          title: '비닐 겹쳐 다리미로 융착한 방수 카드·문서 지갑',
          difficulty: '어려움 · 20분',
          materials: '종이호일(유산지) 2장, 다리미, 가위, 두꺼운 비닐 여러 장',
          steps: ['디자인이 예쁜 두꺼운 쇼핑 비닐봉지를 4~5겹 겹치고 위아래를 종이호일로 완전히 감쌉니다.', '중간 온도 다리미로 종이호일 위를 천천히 눌러 비닐끼리 녹여 한 장의 가죽 같은 시트로 만듭니다.', '식힌 뒤 반으로 접어 양옆만 다시 좁게 열접착하거나 바느질해 질긴 방수 파우치를 만듭니다.']
        },
        {
          id: 'bag-garden-root-wrap',
          title: '화분 나눔·묘목 옮길 때 흙 빠짐 막는 뿌리 감싸개',
          difficulty: '매우 쉬움 · 2분',
          materials: '고무줄 또는 끈',
          steps: ['포기나누기 한 식물 뿌리 뭉치에 젖은 키친타월을 감쌉니다.', '그 위를 비닐봉지로 감싸고 줄기 아래를 끈으로 가볍게 묶어 수분을 유지합니다.', '이웃에게 모종을 나누어 주러 갈 때 가방 안에 흙이 떨어지지 않습니다.']
        },
        {
          id: 'bag-broom-dust-shield',
          title: '빗자루 헤드에 씌워 머리카락·먼지 엉킴 막고 청소하기',
          difficulty: '매우 쉬움 · 1분',
          materials: '고무줄 또는 집게',
          steps: ['실내 빗자루 솔 부분에 얇은 검정·투명 비닐봉지를 통째로 씌우고 목 부분을 묶습니다.', '거실이나 카펫 주변을 쓸면 정전기로 머리카락과 미세 먼지가 비닐 겉면에 달라붙습니다.', '청소 후 솔에 엉킨 머리카락을 일일이 손으로 뽑지 않고 비닐만 빼서 털어냅니다.']
        },
        {
          id: 'bag-door-draft-roll',
          title: '에어캡 돌돌 말아 끼우는 창문 틈새 바람 차단 봉',
          difficulty: '매우 쉬움 · 5분',
          materials: '남은 에어캡(뽁뽁이), 스카치테이프',
          steps: ['창문에 붙이고 남은 자투리 에어캡을 김밥 말듯 돌돌 길게 말아 테이프로 고정합니다.', '샷시 문이 닫히는 아랫부분 레일이나 틈새에 꾹 눌러 끼워 둡니다.', '틈으로 들어오는 찬바람과 미세먼지 유입을 비용 없이 줄여 줍니다.']
        },
        {
          id: 'bag-food-clip-cord',
          title: '비닐봉지 자체 손잡이로 만드는 간이 짐 묶음·봉지 매듭',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['신문지나 택배박스 묶을 끈이 없을 때 튼튼한 비닐봉지를 찢어 2~3cm 띠로 만듭니다.', '두 가닥을 한 번 꼬아 묶으면 웬만한 종이 끈 못지않게 질기고 잘 풀리지 않습니다.']
        },
        {
          id: 'bag-freezer-mat',
          title: '냉동실 바닥·얼음 트레이 밑 들러붙음 방지 시트',
          difficulty: '매우 쉬움 · 1분',
          materials: '가위',
          steps: ['투명하고 두꺼운 택배 폴리백 한 장을 냉동실 서랍 바닥 넓이에 맞게 자릅니다.', '성형 얼음틀이나 육수 통 아래에 깔아 두면 얼어서 바닥과 들러붙는 현상을 막습니다.']
        },
        {
          id: 'bag-mud-sleeve',
          title: '등산·캠핑 후 진흙 묻은 스틱·폴대 보관 덮개',
          difficulty: '매우 쉬움 · 1분',
          materials: '고무줄',
          steps: ['우산 포장 비닐이나 길쭉한 텍배 비닐을 등산 스틱·텐트 폴대 끝에 끼워 둡니다.', '자동차 트렁크에 실을 때 흙이 다른 캠핑 장비나 시트에 묻는 것을 막아 줍니다.']
        },
        {
          id: 'bag-fruit-ripen',
          title: '덜 익은 키위·아보카도·바나나 후숙 촉진 봉투',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음 (사과 1개 함께 넣으면 효과 증가)',
          steps: ['단단해서 바로 못 먹는 아보카도나 키위를 깨끗한 비닐봉지(또는 종이봉투)에 넣습니다.', '사과를 하나 함께 넣고 입구를 느슨하게 접어 상온에 1~2일 둡니다.', '과일에서 나오는 에틸렌 가스가 가둬져 금방 먹기 좋게 달콤하게 익습니다.']
        }
      ]
    },
    {
      id: 'battery',
      name: '건전지·보조배터리',
      aliases: ['건전지', '배터리', '보조배터리', '리튬배터리', '수은전지'],
      category: '전용수거함',
      material: '금속·화학물질·리튬',
      recycleType: 'special',
      badgeText: '폐건전지 전용수거함 필수',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '안전 배출 품목 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '절대 종량제봉투나 일반 재활용함에 버리지 말고, 아파트·주민센터·대형마트 등에 설치된 폐건전지 전용 수거함에 배출합니다.',
        rinse: '물세척 금지! 물기가 닿지 않게 마른 상태로 보관·배출하세요.',
        parts: '전자제품에서 배터리를 분리할 수 있는 경우 분리 후, 단자(접촉부)에 절연테이프를 붙이면 더욱 안전합니다.',
        isTrash: '일반쓰레기·재활용 혼합 배출 절대 금지 (전용수거함)',
        caution: '리튬 배터리·보조배터리가 압축 쓰레기차나 선별장에서 파손되면 큰 화재로 이어질 수 있습니다.',
        source: '환경부·한국환경공단 폐전지 분리배출 지침'
      },
      reuse: [],
      notRecommendedReason: '수명이 다한 건전지·배터리는 누액 및 화재 위험이 있으므로 재사용하거나 분해하지 말고 반드시 폐건전지 전용수거함에 안전하게 배출해 주세요.'
    },
    {
      id: 'food-bones',
      name: '동물 뼈·달걀 껍데기',
      aliases: ['치킨뼈', '뼈', '닭뼈', '달걀껍데기', '계란껍질', '조개껍데기', '양파껍질', '수박껍질은음식물'],
      category: '일반쓰레기',
      material: '동물성·단단한 부산물',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (음식물쓰레기 아님!)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '일반쓰레기 품목 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '동물 뼈(소·돼지·닭), 생선 뼈, 조개·게 등 갑각류 껍데기, 달걀 껍데기, 견과류 껍데기는 가축 사료나 퇴비화가 어려워 일반쓰레기(종량제봉투)로 버려야 합니다.',
        rinse: '물기를 최대한 빼서 냄새를 줄여 배출합니다.',
        parts: '치킨 뼈에 남은 살코기는 가볍게 떼어내 음식물로, 뼈만 일반쓰레기로 버립니다.',
        isTrash: '일반쓰레기(종량제봉투) 배출',
        caution: '단단한 껍데기나 뼈가 음식물쓰레기 처리 시설에 들어가면 분쇄기 고장의 원인이 됩니다.',
        source: '환경부 음식물류 폐기물 분리배출 기준'
      },
      reuse: [],
      notRecommendedReason: '위생 및 부패 우려가 있는 음식물 부산물입니다. 올바르게 일반쓰레기(종량제봉투)로 배출해 주세요.'
    },
    {
      id: 'butane-spray',
      name: '부탄가스통·스프레이 캔',
      aliases: ['부탄가스', '스프레이', '에어졸', '살충제캔', '헤어스프레이'],
      category: '캔류(안전배출)',
      material: '철캔·잔류가연성가스',
      recycleType: 'special',
      badgeText: '가스 완전 제거 후 캔류 배출',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '안전 처리 우선 품목 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '환기가 잘되고 화기가 없는 실외에서 노즐을 누르거나 전용 펀치로 구멍을 뚫어 잔류가스를 완전히 뺀 뒤 캔류 수거함에 배출합니다.',
        rinse: '물세척 불필요',
        parts: '플라스틱 뚜껑과 분사 노즐 캡은 분리하여 플라스틱류로 버립니다.',
        isTrash: '잔류가스 제거 후 캔류 재활용 가능',
        caution: '실내나 가스레인지·라이터 근처에서 절대 구멍을 뚫지 마세요. 가스가 남은 채 버리면 수거 차량 화재의 원인이 됩니다.',
        source: '한국소비자원·환경부 안전 분리배출 지침'
      },
      reuse: [],
      notRecommendedReason: '고압 가연성 가스가 담겨 있던 용기이므로 재사용·가공하지 말고 안전 수칙에 따라 잔류가스를 비운 뒤 캔류로 배출하세요.'
    },
    {
      id: 'composite-tube',
      name: '복합재질 원통형 통',
      aliases: ['프링글스', '감자칩통', '과자통', '복합재질'],
      category: '일반쓰레기',
      material: '종이+알루미늄+플라스틱+철',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (뚜껑만 플라스틱)',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '복합재질 일반쓰레기 (산정 제외)',
      co2Source: null,
      recycling: {
        method: '투명 플라스틱 뚜껑만 분리해 플라스틱류로 배출하고, 종이·알루미늄·철 바닥이 일체형으로 붙은 몸통은 일반쓰레기(종량제봉투)로 배출합니다.',
        rinse: '부스러기를 털어낸 뒤 버립니다.',
        parts: '플라스틱 뚜껑은 분리 가능하므로 따로 플라스틱류에 버려주세요.',
        isTrash: '몸통은 일반쓰레기 / 플라스틱 뚜껑은 플라스틱류',
        caution: '겉면이 종이처럼 보여도 안쪽이 은박 코팅이고 바닥이 금속이라 종이류로 재활용되지 않습니다.',
        source: '한국환경공단·한국소비자원 분리배출 안내'
      },
      reuse: [
        {
          id: 'tube-pasta',
          title: '파스타면·긴 조리도구·미술 붓 보관통',
          difficulty: '매우 쉬움 · 5분',
          materials: '키친타월(또는 포장지)',
          steps: ['원통 안쪽 기름기를 마른 키친타월로 여러 번 닦아 냄새를 날립니다.', '필요하면 겉면을 남은 포장지나 마스킹 테이프로 깔끔히 감쌉니다.', '부러지기 쉬운 긴 스파게티면이나 뜨개바늘·긴 화방 붓을 넣어 뚜껑을 닫습니다.']
        },
        {
          id: 'tube-cable',
          title: '구급약·선글라스·안경 휴대 보호 통',
          difficulty: '매우 쉬움 · 5분',
          materials: '견출지 또는 마스킹 테이프',
          steps: ['속을 깨끗이 닦아낸 원통 안쪽 바닥에 얇은 천을 한 조각 깔아 완충합니다.', '야외 나들이나 여행 가방에 넣을 선글라스·비상 구급약품을 담고 투명 뚜껑을 닫습니다.', '튼튼한 원통 구조가 가방 안에서 눌려 파손되는 것을 막아 줍니다.']
        },
        {
          id: 'tube-bag-dispenser',
          title: '비닐봉투·행주 롤 뽑아 쓰는 디스펜서',
          difficulty: '쉬움 · 5분',
          materials: '커터칼 또는 가위',
          steps: ['깨끗한 투명 뚜껑 정중앙에 X자 모양(십자)으로 칼집을 작게 냅니다.', '남은 위생 비닐봉지들을 끝과 끝을 겹쳐 돌돌 말아 원통 안에 넣습니다.', '맨 위 봉지 끝을 X자 구멍으로 빼내고 뚜껑을 닫아 한 장씩 쏙쏙 뽑아 씁니다.']
        },
        {
          id: 'tube-poster',
          title: '포스터·도면·접이식 우산 보관·운반 케이스',
          difficulty: '매우 쉬움 · 3분',
          materials: '마스킹 테이프',
          steps: ['물기가 없는 마른 접이식 우산이나 돌돌 만 포스터·달력을 통 길이에 맞춰 넣습니다.', '길이가 더 길면 두 통의 바닥 한쪽을 뚫고 이어 붙여 긴 보호 원통으로 씁니다.', '먼지가 쌓이거나 모서리가 찌그러지지 않게 보관·전달할 수 있습니다.']
        },
        {
          id: 'tube-hairband-stand',
          title: '모래·쌀 채워 세우는 머리띠·헤어밴드 거치대',
          difficulty: '쉬움 · 10분',
          materials: '못 쓰는 자갈·모래 조금, 자투리 천과 테이프',
          steps: ['원통 무게 중심이 잡히도록 바닥에 마른 자갈이나 모래를 1/4가량 채웁니다.', '원통 겉면을 부드러운 헌 옷 소매나 펠트 천으로 감싸고 투명 뚜껑을 닫아 테이프로 봉합니다.', '책상 위에 세로로 세워 두거나 옆으로 뉘여 머리띠와 헤어슈슈를 끼워 정리합니다.']
        },
        {
          id: 'tube-yarn-holder',
          title: '뜨개실·포장 마끈 풀림 방지 실통',
          difficulty: '쉬움 · 5분',
          materials: '가위',
          steps: ['플라스틱 투명 뚜껑 가운데에 동전 크기보다 작게 둥근 구멍을 냅니다.', '뜨개실이나 마끈 뭉치를 원통 안에 넣고 실 끝을 구멍으로 빼냅니다.', '실타래가 바닥에 굴러가 먼지가 묻지 않고 일정한 힘으로 실이 풀립니다.']
        },
        {
          id: 'tube-coin-bank',
          title: '투명 뚜껑 동전·지폐 저금통',
          difficulty: '쉬움 · 5분',
          materials: '커터칼, 마스킹 테이프',
          steps: ['투명 플라스틱 뚜껑 가운데에 동전이 들어갈 만한 일자 구멍을 3cm 길이로 냅니다.', '뚜껑 가장자리를 마스킹 테이프로 원통 몸통에 둘러 쉽게 열리지 않게 합니다.', '겉면에 목표 문구나 여행지 그림을 붙여 저금통으로 씁니다.']
        },
        {
          id: 'tube-sun-oven',
          title: '은박 내벽 활용한 어린이 태양열 조리 과학 놀이',
          difficulty: '보통 · 15분',
          materials: '커터칼, 비닐랩, 나무꼬치, 마시멜로나 초콜릿 조각',
          steps: ['내부 은박 코팅이 훼손되지 않은 통 옆면을 세로로 창문처럼 오려 열어 둡니다.', '열린 창문 위에 투명 랩을 팽팽히 씌워 햇빛 온실 효과를 만듭니다.', '나무꼬치에 작은 초콜릿을 꽂아 통 가운데에 통과시켜 맑은 날 녹는 모습을 관찰합니다.']
        },
        {
          id: 'tube-rainstick',
          title: '이쑤시개와 쌀 넣은 빗소리 악기(레인스틱)',
          difficulty: '보통 · 20분',
          materials: '압정·이쑤시개 여러 개, 잡곡 쌀 한 줌, 테이프',
          steps: ['원통 바깥에서 안쪽으로 압정 구멍을 나선형으로 15~20개 낸 뒤 이쑤시개를 꽂고 튀어나온 끝을 자릅니다.', '안쪽에 생쌀이나 작은 팥을 한 줌 넣고 투명 뚜껑을 씌운 뒤 테이프로 막습니다.', '통을 천천히 기울이면 쌀알이 이쑤시개에 부딪히며 빗소리를 내는 악기가 됩니다.']
        },
        {
          id: 'tube-gift-cylinder',
          title: '머플러·양말·수제 쿠키 원통 선물 패키지',
          difficulty: '쉬움 · 10분',
          materials: '예쁜 포장지 또는 남은 크래프트지, 마끈, 유산지(식품 시)',
          steps: ['속을 깨끗이 닦은 원통 겉면에 선물 분위기에 맞는 포장지를 붙입니다.', '양말, 손수건, 머플러 또는 유산지로 싼 작은 선물을 안에 쏙 넣고 뚜껑을 닫습니다.', '뚜껑 주변에 마끈을 리본으로 묶어 찌그러짐 없는 선물 박스로 씁니다.']
        },
        {
          id: 'tube-candle-mold',
          title: '긴 원기둥 양초 만들기 성형 틀',
          difficulty: '보통 · 20분',
          materials: '면 심지, 나무젓가락, 녹인 잔여 밀랍·소이왁스',
          steps: ['금속 바닥 중앙에 작은 구멍을 내고 심지를 끼워 밖에서 테이프로 꼼꼼히 막습니다.', '위쪽은 나무젓가락으로 심지를 가운데 고정한 뒤 중탕해 녹인 왁스를 붓습니다.', '하루 굳힌 후 원통 옆 이음새를 가위로 갈라 벗기면 곧은 기둥 양초가 완성됩니다.']
        },
        {
          id: 'tube-battery-collect',
          title: '다 쓴 AA·AAA 폐건전지 안전 수거 통',
          difficulty: '매우 쉬움 · 2분',
          materials: '유성펜 또는 견출지',
          steps: ['깨끗이 닦은 원통 겉면에 ‘폐건전지함’이라고 크게 적어 현관 선반에 세웁니다.', '리모컨이나 도어락에서 나온 다 쓴 건전지를 뚜껑 닫아 안전하게 모읍니다.', '어느 정도 차면 수거함에 통 안 건전지들만 쏟아 배출합니다.']
        },
        {
          id: 'tube-knitting-spool',
          title: '투명 뚜껑·나무막대 활용한 리본·테이프 거치대',
          difficulty: '쉬움 · 10분',
          materials: '송곳, 나무젓가락 또는 긴 빨대, 선물용 리본·마스킹테이프 롤',
          steps: ['원통 양옆 상단에서 3cm 아래 위치에 마주 보게 구멍을 뚫습니다.', '나무젓가락이나 굵은 막대에 리본·마스킹 테이프 롤 여러 개를 끼워 통 구멍에 걸칩니다.', '테이프가 한곳에 가지런히 걸려 필요한 것만 당겨 끊어 쓰기 편리합니다.']
        },
        {
          id: 'tube-dry-vase',
          title: '물 넣지 않는 드라이플라워·강아지풀 인테리어 화병',
          difficulty: '쉬움 · 10분',
          materials: '마끈 또는 헌 천, 드라이플라워(물기 없는 조화)',
          steps: ['내부 종이 재질이 젖지 않도록 반드시 물을 붓지 않는 드라이플라워·목화솜만 꽂습니다.', '통이 넘어지지 않게 바닥에 모래·자갈을 약간 넣어 무게감을 줍니다.', '겉면을 마끈으로 돌돌 감아 침실이나 책상 위 내추럴 장식으로 씁니다.']
        }
      ]
    },
    {
      id: 'paper-container',
      name: '종이 용기',
      aliases: ['종이용기', '종이도시락', '종이그릇', '종이보울', '종이죽통'],
      category: '종이류/일반쓰레기',
      material: '종이 (내부 방수 코팅 가능)',
      recycleType: 'trash',
      badgeText: '음식물 오염 시 일반쓰레기',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '오염·코팅 여부에 따른 처리 차이로 산정 제외',
      co2Source: null,
      recycling: {
        method: '종이 용기에 기름·국물·양념이 스며들었거나 코팅이 벗겨지지 않는 경우에는 일반쓰레기(종량제봉투)로 배출합니다. 코팅되지 않은 겉종이 덮개만 깨끗하다면 종이류로 분리합니다.',
        rinse: '재활용 가능한 깨끗한 종이팩 계열 표시가 있는 경우에만 물로 헹궈 건조해 배출하세요.',
        parts: '함께 온 플라스틱 뚜껑이나 비닐 실링은 본체와 분리해 각각 배출합니다.',
        isTrash: '음식물 오염·내부 코팅 종이용기는 일반쓰레기(종량제봉투)',
        caution: '겉면이 종이처럼 보여도 안쪽이 PE 방수 코팅된 국물·샐러드 종이 용기는 일반 종이류(폐지)에 섞이면 재활용이 어렵습니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'paperc-seed',
          title: '깨끗한 종이 용기 미니 모종·새싹 포트',
          difficulty: '쉬움 · 5분',
          materials: '이쑤시개, 상토, 씨앗',
          steps: ['기름기 없이 깨끗이 씻어 말린 종이 용기 바닥에 이쑤시개로 배수 구멍을 3~4개 뚫습니다.', '배양토를 채우고 허브나 새싹 채소 씨앗을 심습니다.', '내부 코팅 덕분에 물 주기에 일정 기간 버텨 창가 재배용으로 쓸 수 있습니다.']
        },
        {
          id: 'paperc-tray',
          title: '책상 위 클립·지우개·영수증 임시 트레이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['음식물이 전혀 묻지 않아 깨끗이 마른 종이 보울이나 겉 슬리브를 준비합니다.', '책상 위에서 굴러다니는 머리끈, 클립, 동전, 포스트잇을 담는 임시 트레이로 씁니다.']
        },
        {
          id: 'paperc-craft',
          title: '물감·목공풀 섞어 쓰는 작업용 소형 용기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['내부가 코팅된 깨끗한 종이 그릇을 미술·DIY 작업대 옆에 놓습니다.', '아크릴 물감을 조색하거나 목공풀·물을 섞는 용기로 활용합니다.']
        },
        {
          id: 'paperc-peel-bowl',
          title: '요리 중 양파 껍질·채소 자투리 받침 그릇',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['도마 옆에 낡거나 한 번 헹군 종이 용기를 올려 둡니다.', '야채를 다듬으면서 나오는 껍질과 꼬투리를 바로 담아 한 번에 비웁니다.']
        },
        {
          id: 'paperc-cat-grass',
          title: '반려묘 캣그라스·귀리 새싹 재배 보울',
          difficulty: '쉬움 · 5분',
          materials: '송곳, 배양토, 캣그라스(귀리·보리) 씨앗',
          steps: ['넓고 낮은 깨끗한 종이 용기 바닥에 물빠짐 구멍을 내고 흙을 4cm 채웁니다.', '씨앗을 고르게 뿌리고 흙으로 얇게 덮어 분무기로 물을 줍니다.', '무게가 가볍고 모서리가 날카롭지 않아 반려묘 옆에 두기 부담 없습니다.']
        },
        {
          id: 'paperc-deodorizer-open',
          title: '베이킹소다·숯 넣은 신발장 탈취 그릇',
          difficulty: '매우 쉬움 · 2분',
          materials: '베이킹소다 또는 작은 숯',
          steps: ['물기 없는 종이 용기에 베이킹소다 3~4큰술이나 숯 조각을 담습니다.', '함께 온 플라스틱 뚜껑이 있다면 뚜껑에 구멍 몇 개를 뚫어 덮어 둡니다.', '신발장이나 옷장 선반 구석에 놓아 습기와 냄새를 빨아들이는 데 씁니다.']
        },
        {
          id: 'paperc-snack-bowl',
          title: '깨끗한 건조 껍질 견과·감자칩 담는 일시용 그릇',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['샐러드나 볶음밥 없이 마른 빵·마른 과자만 담겼던 깨끗한 종이 용기를 털어냅니다.', '껍질 있는 땅콩이나 호박씨를 까먹을 때 껍질 담는 보조 보울로 한 번 더 씁니다.']
        },
        {
          id: 'paperc-garlic-basket',
          title: '통마늘·생강·양파 보관하는 통풍 바구니',
          difficulty: '매우 쉬움 · 2분',
          materials: '이쑤시개(선택: 옆면 작은 통풍 구멍)',
          steps: ['오염 없는 종이 용기 옆면에 이쑤시개로 작은 통풍 구멍을 몇 군데 뚫습니다.', '통마늘, 양파, 샬롯 등 물기에 약한 구근 채소를 담아 서늘한 선반에 보관합니다.']
        },
        {
          id: 'paperc-yarn-bowl',
          title: '뜨개질할 때 실타래 굴러감 방지 미니 볼',
          difficulty: '쉬움 · 3분',
          materials: '가위',
          steps: ['튼튼하고 깊은 깨끗한 원형 종이 용기 입구 가장자리에 J자 홈을 살짝 오립니다.', '뜨개실 타래를 용기 안에 넣고 실 끝을 J자 홈에 걸어 뜨개질을 합니다.', '실이 바닥을 구르며 먼지가 묻는 일을 간단히 막아 줍니다.']
        },
        {
          id: 'paperc-gift-roundbox',
          title: '투명·종이 뚜껑 닫는 둥근 수제 포장 상자',
          difficulty: '쉬움 · 10분',
          materials: '남은 포장지·유산지, 마끈',
          steps: ['기름기 없이 바짝 말린 종이 용기 겉면을 포장지 띠나 마스킹 테이프로 꾸밉니다.', '안쪽에 유산지나 얇은 종이를 깔고 비누, 캔들, 양말 선물을 담습니다.', '맞는 뚜껑을 닫고 마끈으로 묶어 찌그러짐 없는 선물을 전합니다.']
        }
      ]
    },
    {
      id: 'lid',
      name: '뚜껑',
      aliases: ['뚜껑', '플라스틱뚜껑', '병뚜껑', '컵뚜껑', '용기뚜껑', '리드'],
      category: '부속품 분리배출',
      material: '플라스틱(PP/PE/PS) 또는 금속',
      recycleType: 'recycle',
      badgeText: '뚜껑 자체 재질 확인 후 분리배출',
      popular: false,
      confusing: true,
      co2PerUnit: null,
      unitWeightDesc: '재질·크기 다양성으로 산정 제외',
      co2Source: null,
      recycling: {
        method: '본체(종이컵·유리병·음식 용기 등)의 재질을 그대로 따르지 말고, 뚜껑 자체의 재질을 확인해 분리배출하세요. 대부분의 일회용 컵·배달용기 뚜껑은 플라스틱류(PP/PS/PE), 잼·음료 유리병 금속 뚜껑은 캔류로 배출합니다.',
        rinse: '음식물·음료·소스가 묻어 있다면 물로 가볍게 헹구어 물기를 털어낸 뒤 배출합니다.',
        parts: '뚜껑 안쪽에 실리콘·고무 패킹이나 종이 속지가 붙어 있다면 가능한 만큼 떼어내 일반쓰레기로 버립니다. (작은 병뚜껑은 모아서 배출하면 선별률이 높아집니다)',
        isTrash: '단일 플라스틱·금속 뚜껑은 재활용 / 오염 심하거나 복합고무 패킹 일체형은 일반쓰레기',
        caution: '종이컵이나 종이 용기의 뚜껑이라도 대부분 플라스틱 재질이므로 종이류에 섞어 버리면 안 됩니다.',
        source: '환경부·한국환경공단 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'lid-palette',
          title: '소형 물감·접착제 덜어 쓰기 받침',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 씻어 말린 납작한 플라스틱·금속 용기 뚜껑을 작업대에 놓습니다.', '아크릴 물감, 본드, 레진 등을 소량 짜서 섞는 미니 팔레트로 씁니다.']
        },
        {
          id: 'lid-coaster',
          title: '작은 화분·머그컵 미니 물받침',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['지름이 넓은 깨끗한 잼병 금속 뚜껑이나 컵 뚜껑을 뒤집어 놓습니다.', '다육이 화분이나 물방울 맺히는 아이스 컵 아래에 받쳐 가구를 보호합니다.']
        },
        {
          id: 'lid-magnet',
          title: '금속 병뚜껑·자석 메모 고정 마그넷',
          difficulty: '쉬움 · 10분',
          materials: '소형 자석, 글루건 또는 양면테이프',
          steps: ['깔끔한 잼·음료 금속 병뚜껑 안쪽에 작은 자석을 접착제로 붙입니다.', '겉면을 그림이나 마스킹 테이프로 꾸며 냉장고 메모나 영수증을 붙이는 자석으로 씁니다.']
        },
        {
          id: 'lid-zero-waste-collect',
          title: '병뚜껑 업사이클링 수거함 모아 전달하기',
          difficulty: '쉬움 · 5분',
          materials: '보관할 빈 유리병 또는 상자 (PP/HDPE 병뚜껑 모음)',
          steps: ['크기가 작아 일반 선별장에서 빠지기 쉬운 깨끗한 플라스틱 병뚜껑을 따로 모읍니다.', '한 통이 차면 지역 제로웨이스트 숍이나 병뚜껑 업사이클링 수거함에 전달합니다.']
        },
        {
          id: 'lid-dough-cutter',
          title: '금속 잼병 뚜껑 활용한 원형 쿠키·수제비 커터',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['테두리가 날카롭지 않고 말린 금속 잼·소스 병뚜껑을 깨끗이 씻어 말립니다.', '밀어 둔 쿠키 반죽이나 넓게 편 만두피·국수 반죽 위를 눌러 둥근 모양을 찍습니다.']
        },
        {
          id: 'lid-spice-trivet',
          title: '주방 오일·간장·세제 병 밑 링 자국 막이 받침',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['큰 통조림·분유·아이스크림 플라스틱 뚜껑을 싱크대 구석에 깝니다.', '바닥에 찐득하게 흐르기 쉬운 꿀병, 간장병, 올리브오일 병을 뚜껑 위에 세웁니다.']
        },
        {
          id: 'lid-bug-cover',
          title: '야외·작업실 음료 컵 위 날벌레·먼지 덮개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['넓고 납작한 큰 유리병 뚜껑이나 유제품 플라스틱 뚜껑을 깨끗이 씻습니다.', '잠시 자리를 비울 때 머그컵이나 물컵 위에 덮어 먼지와 벌레가 들어가지 않게 합니다.']
        },
        {
          id: 'lid-furniture-glide',
          title: '넓은 플라스틱 뚜껑 활용한 의자·화분 밀기 패드',
          difficulty: '매우 쉬움 · 2분',
          materials: '펠트 조각(선택)',
          steps: ['부드러운 폴리에틸렌(PE) 재질의 분유·커피 통 뚜껑을 바닥과 닿게 놓습니다.', '무거운 스탠드 화분 다리 밑에 끼워두면 마루가 긁히지 않고 방향 돌리기 쉽습니다.']
        },
        {
          id: 'lid-button-tray',
          title: '단추·반지·귀걸이 잠깐 올려두는 트레이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['작고 턱이 있는 깨끗한 잼병 뚜껑이나 틴케이스 뚜껑을 세면대·침대 옆에 둡니다.', '손 씻거나 잠들기 전 뺀 반지와 귀걸이를 올려 분실을 막습니다.']
        },
        {
          id: 'lid-jar-pin-frame',
          title: '유리병 뚜껑 미니어처 바느질·열쇠고리 액자',
          difficulty: '보통 · 15분',
          materials: '사진 또는 자투리 자수 천, 가위, 접착제',
          steps: ['넓은 금속 병뚜껑 안쪽 지름에 맞춰 사진이나 예쁜 자투리 천을 둥글게 오립니다.', '뚜껑 안쪽 바닥에 붙여 밋밋한 벽면 미니 둥근 액자로 활용합니다.']
        },
        {
          id: 'lid-boardgame-tokens',
          title: '색상·크기별 병뚜껑 보드게임 알·카운팅 교구',
          difficulty: '매우 쉬움 · 3분',
          materials: '유성펜',
          steps: ['빨강, 파랑, 초록 등 색상이 다양한 깨끗한 생수·음료 병뚜껑을 모읍니다.', '숫자나 O/X를 적거나 그대로 오목·알까기·유아 색깔 분류 교구로 씁니다.']
        },
        {
          id: 'lid-candle-snuffer',
          title: '금속 병뚜껑으로 향초 연기 없이 덮어 끄기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['심지 불을 입으로 불어 끄면 그을음과 매운 연기가 많이 납니다.', '단단한 금속 병뚜껑을 초 입구보다 넓게 준비해 불꽃 위를 잠깐 덮어 산소를 차단해 끕니다(고온 주의).']
        },
        {
          id: 'lid-bagel-sponge-stand',
          title: '넓은 반찬·용기 뚜껑으로 세면대 비누 물고임 방지 받침',
          difficulty: '쉬움 · 5분',
          materials: '작은 자갈 5~6개(또는 고무줄 2개)',
          steps: ['턱이 있는 납작한 플라스틱 뚜껑 위에 깨끗한 작은 자갈 몇 개를 깔거나 고무줄 두 개를 평행으로 감습니다.', '고형 비누나 작은 주방 비누를 올려 두면 물 빠짐 공간이 생겨 비누가 무르지 않습니다.']
        },
        {
          id: 'lid-pincushion-cap',
          title: '병뚜껑 바늘꽂이(반짇고리 미니 핀쿠션)',
          difficulty: '쉬움 · 10분',
          materials: '헌 양말·면 천 조각, 솜(또는 자투리 천), 글루건/접착제',
          steps: ['둥근 면 천 조각 안에 자투리 천·솜을 동그랗게 뭉쳐 넣고 입구를 실로 오므립니다.', '깨끗한 플라스틱·금속 병뚜껑 안쪽에 접착제를 발라 천 뭉치를 꼭 끼워 넣습니다.', '책상 서랍 안에서 바늘과 시침핀이 굴러다니지 않게 안전하게 꽂아 둡니다.']
        }
      ]
    },
    {
      id: 'towel',
      name: '수건·타월',
      aliases: ['수건', '타월', '타올', '목욕수건', '세면타월', '손수건', '행주', '걸레'],
      lifeCategory: 'textile',
      category: '의류·생활섬유',
      material: '면·극세사 등 섬유류',
      recycleType: 'trash',
      badgeText: '수거함 기준 확인 또는 일반쓰레기',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '생활섬유 품목으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '아파트·주택가 의류수거함은 운영 주체(민간·지자체)에 따라 깨끗한 면 수건만 받거나 수건·걸레류를 일괄 제외하는 곳이 많습니다. 먼저 수거함 안내문에 ‘수건 가능 여부’가 적혀 있는지 확인하고, 수거 불가 대상이거나 낡고 오염된 수건은 일반쓰레기(종량제봉투)로 배출하세요.',
        rinse: '재활용 수거함이나 기부를 고려하는 수건은 깨끗이 세탁·완전 건조한 상태여야 곰팡이가 생기지 않습니다.',
        parts: '수건만 100% 천 재질인지, 플라스틱 고리·세탁망 등이 붙어 있지 않은지 확인하세요.',
        isTrash: '깨끗하고 수거함 허용 시 의류수거함 / 낡음·오염·기름묻은 걸레는 일반쓰레기(종량제봉투)',
        caution: '지역이나 민간 수거함에 따라 기준이 다르므로 수거함 앞 ‘배출 불가 품목’ 표기를 먼저 확인하고, 동물보호소 등 기부처는 사전 문의를 확인한 뒤 보내세요.',
        source: '지자체 의류수거함 관리 기준 및 환경부 폐의류 분리배출 안내'
      },
      reuse: [
        {
          id: 'towel-rag',
          title: '창틀·현관·신발장 닦는 다회용 청소 걸레',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['물 흡수가 약해지거나 보풀이 난 수건을 손바닥 두 배 크기로 2~4조각 자릅니다.', '가장자리 올 풀림이 싫다면 대각선 방향으로 살짝 눌러 털어 둡니다.', '현관 먼지, 창틀 흙, 가전 위 닦는 전용 걸레로 반복 세탁해 씁니다.']
        },
        {
          id: 'towel-bathmat',
          title: '욕실·베란다 미끄럼 방지 임시 발 매트',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['도톰한 헌 목욕 수건이나 두 장 겹친 면 수건을 반으로 깔끔하게 접습니다.', '샤워실 문 앞이나 베란다 문턱에 깔아 발 물기를 잡는 매트로 씁니다.', '수건처럼 세탁기에 바로 돌려 빨 수 있어 두꺼운 발 매트보다 위생적입니다.']
        },
        {
          id: 'towel-cushion-buffer',
          title: '이사·보관 시 깨지는 그릇 감싸는 완충 포',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['깨끗이 빨아 바짝 말린 오래된 수건들을 이사 박스와 함께 준비합니다.', '유리접시, 와인잔, 액자 사이마다 수건을 끼우고 모서리를 감싸 줍니다.', '일회용 에어캡 없이도 충격 흡수가 잘되며, 짐 푼 뒤 다시 수건으로 쓸 수 있습니다.']
        },
        {
          id: 'towel-shelter-donate',
          title: '유기동물 보호소·나눔처에 깨끗한 수건 기부하기',
          difficulty: '보통 · 10분',
          materials: '배송 상자 (구멍·오염 없는 세탁·건조된 면 수건만)',
          steps: ['인근 유기동물 보호소 공지에서 현재 ‘수건 기부 필요 여부’와 규격을 먼저 확인합니다.', '세탁해 완전히 말린 깨끗한 면 수건만 반듯하게 접어 모읍니다.', '습기가 차지 않게 포장해 보호소나 동물병원 나눔 캠페인에 전달합니다.']
        },
        {
          id: 'towel-mop-pad',
          title: '막대밀대 걸레 클립에 끼워 쓰는 교체용 바닥 걸레',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['낡은 세면 수건을 막대밀대 헤드 가로 길이에 맞게 반으로 자릅니다.', '청소기 밀대 클립 홈에 꽉 물려 거실 마루 물걸레질에 활용합니다.', '물티슈 청소포 대신 손빨래·세탁해 수십 번 이상 재사용할 수 있습니다.']
        },
        {
          id: 'towel-dish-dry-mat',
          title: '설거지 후 그릇·냄비 물기 빼는 주방 건조 매트',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['얼룩 없이 깨끗하게 삶아 말린 도톰한 수건을 싱크대 옆에 2겹으로 깝니다.', '식기건조대에 다 못 올린 큰 냄비나 와인잔을 거꾸로 엎어 물기를 뺍니다.', '사용 후 널어 말리면 세균 번식 우려 없이 주방 조리대를 뽀송히 유지합니다.']
        },
        {
          id: 'towel-door-draft',
          title: '돌돌 말아 방문·창문 틈새에 받치는 외풍 차단 봉',
          difficulty: '매우 쉬움 · 1분',
          materials: '고무줄 2개(선택)',
          steps: ['긴 수건이나 목욕 타월을 길쭉한 원통 모양이 되게 힘주어 돌돌 맙니다.', '양 끝이 풀리지 않게 고무줄을 감거나 바닥에 말린 끝이 아래로 가게 둡니다.', '겨울철 창틀 아래나 방문 밑 틈에 길게 받쳐 찬바람 유입을 막습니다.']
        },
        {
          id: 'towel-umbrella-mat',
          title: '비 오는 날 현관 젖은 우산·장화 물기 받이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['장마철 현관 바닥 한쪽이나 신발장 트레이 위에 어두운 색 헌 수건을 깝니다.', '우산을 접어 세워 두거나 젖은 운동화를 잠시 올려 물기가 복도로 퍼지는 걸 막습니다.']
        },
        {
          id: 'towel-crisper-liner',
          title: '냉장고 채소 서랍 결로·습기 흡수 바닥 깔개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['세탁해서 바짝 말린 깨끗한 면 수건을 냉장고 야채칸 바닥에 1장 깝니다.', '상추, 오이, 시금치 등에서 나오는 과도한 습기를 수건이 빨아들여 무름을 늦춥니다.', '일주일에 한 번 수건만 꺼내 빨아 교체하면 서랍 전체를 자주 씻지 않아도 됩니다.']
        },
        {
          id: 'towel-pet-paw-wipe',
          title: '산책 후 반려동물 발 닦기·목욕 전용 타월',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['부드러운 촉감은 남았는데 끝이 헤진 수건을 현관 신발장 옆에 따로 둡니다.', '산책 후 젖은 발과 배를 닦거나 목욕 후 물기를 꾹꾹 눌러 흡수시키는 전용으로 씁니다.']
        },
        {
          id: 'towel-ironing-pad',
          title: '다림질 판 위 덧대는 추가 열 완충 패드',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['다리미판 겉천이 얇아져 판 무늬가 옷에 찍힐 때 활용합니다.', '면 수건 1~2장을 판 위에 넓게 펴서 깔면 푹신함이 살아나 주름이 잘 펴집니다.']
        },
        {
          id: 'towel-knee-garden-pad',
          title: '바닥 청소·베란다 분갈이용 접이식 무릎 쿠션',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['부피 큰 목욕 수건이나 세면 수건 2장을 4겹으로 네모나게 접습니다.', '타일 위에서 쪼그려 앉아 분갈이나 하부장을 닦을 때 무릎 아래에 깝니다.']
        },
        {
          id: 'towel-stretch-strap',
          title: '어깨·종아리 유연성 스트레칭용 운동 밴드',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['길쭉하고 탄탄한 면 수건의 양 끝을 두 손으로 팽팽하게 잡습니다.', '머리 위로 넘겨 어깨를 펴거나 누워서 발바닥에 걸어 종아리 스트레칭에 씁니다.']
        },
        {
          id: 'towel-windshield-cover',
          title: '겨울밤 주차 차량 앞유리 성에·눈 방지 덮개',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['큰 비치타월이나 헌 목욕 타월 2장을 야외 주차한 차의 앞유리 위에 넓게 펼칩니다.', '양 끝을 운전석·조수석 문 안쪽으로 살짝 끼워 문 닫아 고정합니다.', '아침 출근길 성에를 긁어내느라 시동을 오래 켜둘 필요가 줄어듭니다.']
        },
        {
          id: 'towel-hot-compress',
          title: '전자레인지 30초 스팀 온찜질 수건 팩',
          difficulty: '매우 쉬움 · 2분',
          materials: '지퍼백(선택: 물기 보존용)',
          steps: ['깨끗이 빤 면 수건을 미지근한 물에 적셔 물기가 흐르지 않을 만큼 꽉 짭니다.', '돌돌 말아 전자레인지에 30~40초 데운 뒤 적정 온도인지 손으로 먼저 확인합니다.', '뻐근한 목·어깨나 손에 올려 일회용 핫팩 없이 따뜻하게 찜질합니다.']
        },
        {
          id: 'towel-neck-support',
          title: '수면·여행 중 목·허리 틈새 받치는 롤 베개',
          difficulty: '매우 쉬움 · 2분',
          materials: '고무줄 2개',
          steps: ['도톰한 수건을 세로로 반 접은 뒤 김밥 말듯 단단하게 원통형으로 맙니다.', '양 끝을 고무줄로 묶어 풀리지 않게 합니다.', '장거리 차량 이동 시 허리 뒤에 받치거나 경추 지지용 베개 보조로 씁니다.']
        },
        {
          id: 'towel-pot-lid-steam',
          title: '뚝배기·찜 요리 시 손 데임 막는 냄비 손잡이 포',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['순면 소재의 두꺼운 헌 수건을 4겹으로 두툼하게 접습니다.', '뜨거운 냄비 뚜껑이나 오븐 그릇을 옮길 때 주방 장갑 대용으로 잡습니다(불꽃 직접 접촉 금지).']
        },
        {
          id: 'towel-laundry-shoe-bag',
          title: '세탁기 탈수·건조 시 운동화·소음 완화 완충 수건',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['세탁망에 넣은 운동화나 무거운 청바지 한 벌을 단독 세탁·탈수할 때 활용합니다.', '낡은 헌 수건 2~3장을 함께 넣어 주면 세탁조 편심 쏠림과 쿵쾅거림을 줄여 줍니다.']
        },
        {
          id: 'towel-plant-frost',
          title: '영하권 밤 베란다 식물 보온·냉해 방지 덮개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['갑작스러운 한파 예보가 있을 때 베란다 창가 식물 화분 위를 마른 수건으로 덮어 둡니다.', '아침에 햇빛이 들면 걷어 주고, 수건 한 장만으로도 찬 기운 직접 접촉을 막아 줍니다.']
        },
        {
          id: 'towel-sponge-cloth',
          title: '구멍 뚫리지 않게 접어 꿰맨 다회용 욕실 샤워 타월',
          difficulty: '쉬움 · 10분',
          materials: '가위, 실과 바늘',
          steps: ['부드러운 극세사나 얇은 면 수건을 손에 쥐기 편한 반 크기로 자릅니다.', '가장자리를 접어 박음질하거나 두 겹을 붙여 비누 거품 내기용 바디 타월로 씁니다.']
        },
        {
          id: 'towel-yoga-kneel-roll',
          title: '운동 매트가 얇을 때 손목·꼬리뼈 보호용 접이 패드',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['홈트레이닝 중 플랭크나 브릿지 동작에서 손목·등이 배길 때 씁니다.', '수건을 3번 접어 매트 위에 얹어 두면 푹신하게 쿠션감을 보태 줍니다.']
        },
        {
          id: 'towel-hair-plopping',
          title: '머리카락 물기 빼는 마찰 적은 드라이 터번 수건',
          difficulty: '매우 쉬움 · 1분',
          materials: '단추와 고무줄(터번 개조 시, 없어도 그대로 감싸기 가능)',
          steps: ['보풀이 부드러운 헌 면 수건을 반으로 접거나 그대로 머리에 뒤집어 감쌉니다.', '드라이기를 켜기 전 5분만 수건으로 수분을 흡수시켜 전기 건조 시간을 크게 단축합니다.']
        },
        {
          id: 'towel-braided-rug',
          title: '세 가닥 땋아 만드는 흡수력 좋은 욕실 타월 매트',
          difficulty: '어려움 · 35분',
          materials: '헌 수건 3~4장, 가위, 튼튼한 실과 바늘',
          steps: ['수건을 5cm 폭의 긴 띠 여러 개로 자르고 서로 꿰매어 긴 줄 3가닥을 만듭니다.', '머리 땋기처럼 촘촘하게 땋은 뒤 동그랗거나 타원형으로 말아 줄끼리 이어 꿰맵니다.', '물 흡수가 뛰어나고 세탁이 편리한 업사이클링 발 매트가 완성됩니다.']
        },
        {
          id: 'towel-furniture-pad',
          title: '무거운 책장·세탁기 밀 때 밑에 까는 이동 깔개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['마른 낡은 수건을 가구 앞뒤 다리 밑에 끼워 넣습니다.', '수건 위를 지그시 밀면 마찰이 적어 강화마루나 장판이 긁히지 않고 혼자 옮기기 쉽습니다.']
        },
        {
          id: 'towel-glove-mitt',
          title: '손 모양대로 꿰매 만든 세차·블라인드 청소 장갑',
          difficulty: '보통 · 15분',
          materials: '가위, 유성펜, 바늘과 실',
          steps: ['반 접은 수건 위에 손을 쫙 펴고 장갑 모양보다 2cm 넉넉하게 선을 그립니다.', '손목 아래만 남기고 테두리를 튼튼히 꿰맨 뒤 뒤집어 손에 낍니다.', '블라인드 날 사이, 차량 휠, 현관 틈을 손가락 감각 그대로 닦기 아주 좋습니다.']
        },
        {
          id: 'towel-paint-brush-wipe',
          title: '수채화·아크릴 붓 물기 조절용 작업실 전용 천',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['색이 바래거나 낡은 수건을 반으로 잘라 그림 작업대 옆에 놓습니다.', '붓을 물에 씻은 뒤 휴지나 키친타월을 찢어 쓰지 않고 수건에 톡톡 눌러 물기를 뺍니다.']
        },
        {
          id: 'towel-ice-cooler-top',
          title: '아이스박스 뚜껑 안쪽 틈새 메워 보냉력 높이는 수건 덮개',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['캠핑 시 아이스박스에 음식을 채운 뒤 윗부분에 빈 공간이 남으면 냉기가 빠져나갑니다.', '깨끗하고 마른 큰 수건 한 장을 식품 맨 위에 덮어 뚜껑을 닫으면 보냉 시간이 길어집니다.']
        },
        {
          id: 'towel-dust-trap-under-fridge',
          title: '냉장고·세탁기 밑 좁은 틈새 먼지 쓸어내는 긴 막대 감싸개',
          difficulty: '매우 쉬움 · 2분',
          materials: '긴 자 또는 옷걸이 막대, 고무줄',
          steps: ['긴 플라스틱 자나 안 쓰는 빗자루 손잡이 끝에 얇은 헌 수건을 감싸 고무줄로 묶습니다.', '가전제품 아래 바닥 2~3cm 틈으로 밀어 넣어 청소기 노즐이 안 닿는 먼지를 훑어 냅니다.']
        },
        {
          id: 'towel-pin-stuffing',
          title: '잘게 자른 수건 자투리로 쿠션·바늘꽂이 속 채우기',
          difficulty: '쉬움 · 10분',
          materials: '가위',
          steps: ['걸레로도 쓰기 힘들 만큼 얇아진 수건 자투리를 2cm 크기로 잘게 자릅니다.', '빵빵함이 줄어든 바늘꽂이나 작은 장식 쿠션 안쪽을 채워 넣는 충전재로 씁니다.']
        },
        {
          id: 'towel-car-wash-dry',
          title: '세차 후 차량 물기 제거·유리 닦기 전용 타월',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['유연제를 쓰지 않고 세탁한 낡은 극세사·면 수건을 트렁크에 2~3장 싣고 다닙니다.', '빗물이나 세차 후 물기가 남기 쉬운 사이드미러·차 문 안쪽 틈새를 닦아 물얼룩을 막습니다.']
        }
      ]
    },
    {
      id: 'bedding-pillow',
      name: '이불·베개·쿠션',
      aliases: ['이불', '베개', '베개솜', '이불솜', '담요', '쿠션', '방석'],
      lifeCategory: 'textile',
      category: '의류·생활섬유',
      material: '솜·폴리에스터·면 복합 섬유',
      recycleType: 'special',
      badgeText: '의류수거함 제외 확인·종량제 또는 대형폐기물',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '재질·부피 다양성으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '솜이 들어간 이불·베개·방석·쿠션은 대부분의 의류수거함에서 배출 금지 품목입니다. 크기가 작아 종량제봉투에 들어가고 묶인다면 일반쓰레기(종량제봉투)로, 부피가 커 봉투에 들어가지 않는 이불은 지자체 대형폐기물 스티커(온라인/앱 신고)로 배출하세요.',
        rinse: '홑겹 담요나 순수 면 이불 커버는 수거함에 따라 수거가 가능한 경우가 있으므로, 수거함 안내문의 ‘이불류 가능 여부’를 먼저 확인하세요.',
        parts: '베개 속 메모리폼·라텍스·메밀껍질 등 충전재가 분리된다면 겉 커버는 세탁 후 재사용·분리 여부를 확인합니다.',
        isTrash: '일반 솜이불·베개·쿠션은 일반쓰레기(종량제봉투) 또는 대형폐기물',
        caution: '의류수거함 앞에 무작정 쌓아두면 무단투기 과태료 대상이 될 수 있으니 지자체 대형폐기물 기준을 확인하세요.',
        source: '각 시·군·구 폐기물 관리 조례 및 의류수거함 안내'
      },
      reuse: [
        {
          id: 'bedding-pet-cushion',
          title: '반려동물 전용 휴식 매트·방석 깔개',
          difficulty: '쉬움 · 5분',
          materials: '깨끗한 덧커버(선택)',
          steps: ['오래되어 탄력이 줄거나 바랜 얇은 차렵이불·헌 쿠션을 세탁해 말립니다.', '겉에 헌 침대 커버나 수건을 한 번 더 씌워 반려동물 전용 침대로 깔아 줍니다.', '원래 겉면 오염이 심하면 교체 커버만 빨아 쓰면 되어 관리가 편합니다.']
        },
        {
          id: 'bedding-cover-reuse',
          title: '멀쩡한 면 이불·베개 커버로 장바구니·파우치 만들기',
          difficulty: '보통 · 20분',
          materials: '가위, 바늘과 실',
          steps: ['지퍼가 고장 나거나 낡은 면·린넨 이불 커버에서 해지지 않은 넓은 부분을 잘라냅니다.', '가방(40×45cm)이나 소품 파우치 모양으로 접어 양옆을 바느질하고 끈을 답니다.', '가볍고 튼튼한 다회용 장바구니로 다시 쓸 수 있습니다.']
        },
        {
          id: 'bedding-draft-stopper',
          title: '겨울철 창틀·현관 문틈 외풍 차단 쿠션',
          difficulty: '매우 쉬움 · 3분',
          materials: '추가 준비물 없음',
          steps: ['길쭉한 헌 베개나 돌돌 팽팽하게 만 얇은 무릎담요를 준비합니다.', '겨울철 찬바람이 스며드는 베란다 샷시 문틀이나 현관문 안쪽 바닥에 길게 받칩니다.', '실내 온도를 지키는 난방 보조 도우미로 바로 활용할 수 있습니다.']
        },
        {
          id: 'bedding-furniture-pad',
          title: '가구·가전 위치 옮길 때 바닥 긁힘 방지 패드',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 낡은 퀼트 이불이나 낡은 방석을 이사·방 구조 변경 시 준비합니다.', '무거운 책장·소파 다리 밑에 깔고 담요 끝을 잡아당기며 이동합니다.', '장판 찍힘이나 마루 긁힘 없이 안전하게 가구를 옮길 수 있습니다.']
        },
        {
          id: 'bedding-car-trunk-liner',
          title: '자동차 트렁크 오염 방지·캠핑 바닥 방어 담요',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['보풀이 많이 난 플리스 담요나 낡은 침대 패드를 트렁크에 접어 싣고 다닙니다.', '흙 묻은 화분, 자전거, 캠핑 쿨러를 실을 때 바닥에 넓게 펼쳐 시트 오염을 막습니다.']
        },
        {
          id: 'bedding-mirror-moving-wrap',
          title: '이사 시 큰 거울·TV·액자 감싸는 대형 보호포',
          difficulty: '매우 쉬움 · 2분',
          materials: '마끈 또는 포장 테이프',
          steps: ['두께감 있는 구이불·침대 패드를 전신 거울이나 모니터 앞뒷면에 넓게 덮습니다.', '테이프나 끈으로 둘러 감싸면 별도 대형 에어캡을 사지 않아도 파손을 막습니다.']
        },
        {
          id: 'bedding-cotton-rags',
          title: '얇은 면 시트·베개 커버 잘라 쓰는 먼지 청소포',
          difficulty: '매우 쉬움 · 5분',
          materials: '가위',
          steps: ['면이나 거즈 소재의 이불 홑겹 커버가 찢어졌다면 가로세로 25cm 정도로 여러 장 자릅니다.', '밀대 걸레나 창틀 닦기용 일회용 물티슈 대체 청소포로 활용합니다.']
        },
        {
          id: 'bedding-ironing-layer',
          title: '두꺼운 면 패드로 다리미판 쿠션 보강하기',
          difficulty: '쉬움 · 10분',
          materials: '가위, 끈 또는 옷핀',
          steps: ['오래된 순면 매트리스 패드나 누빔 이불을 다리미판 상판 크기에 맞춰 자릅니다.', '기존 다리미판 커버 아래에 한 겹 덧대어 씌우면 와이셔츠 단추 자국이 덜 납니다.']
        },
        {
          id: 'bedding-shelf-dust-sheet',
          title: '개방형 행거·선반 위 옷 먼지 가림 커튼',
          difficulty: '매우 쉬움 · 3분',
          materials: '집게 또는 커튼 링',
          steps: ['색상이 무난한 헌 베개 커버나 얇은 면 여름 이불을 깨끗이 빨아 다림질합니다.', '행거나 책장 윗봉에 집게로 걸어 가림막 커튼처럼 드리우면 먼지와 햇빛 바램을 막습니다.']
        },
        {
          id: 'bedding-pillowcase-laundry',
          title: '큰 베개 커버를 여행용 세탁물·계절 옷 보관 주머니로 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['이불과 짝이 안 맞게 남은 깨끗한 베개 커버를 준비합니다.', '여행 가방 안 빨랫감 모아두는 주머니나 계절 지난 스웨터 보관 커버로 넣습니다.', '비닐 압축팩 없이도 통풍이 잘되어 의류 곰팡이 예방에 좋습니다.']
        },
        {
          id: 'bedding-cushion-refill',
          title: '깨끗한 베개·쿠션 속 솜을 납작해진 방석·인형에 보충하기',
          difficulty: '쉬움 · 10분',
          materials: '가위, 바늘과 실',
          steps: ['겉면만 낡았지만 안쪽 폴리에스터 방울솜이 깨끗하고 살아 있는 베개를 가릅니다.', '탄력이 빠진 거실 등받이 쿠션이나 인형의 터진 부위를 통해 솜을 옮겨 채워 줍니다.']
        },
        {
          id: 'bedding-washer-vibration',
          title: '층간소음 줄이는 홈트·실내 운동용 두꺼운 방석 매트',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['꺼졌지만 두꺼운 헌 솜방석 1~2개를 매트 아래에 겹쳐 둡니다.', '무릎을 대고 스트레칭하거나 아령을 내려놓을 때 바닥 충격을 부드럽게 흡수합니다.']
        },
        {
          id: 'bedding-car-frost-cover',
          title: '눈·서리 오는 겨울밤 차량 앞유리 전체 커버',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['얇고 넓은 여름용 홑겹 이불이나 침대 시트를 준비합니다.', '눈이나 한파 예보 시 야외 주차한 차 앞유리에 덮고 양 문틈에 시트 끝을 끼워 닫습니다.']
        },
        {
          id: 'bedding-rag-quilt-pad',
          title: '베란다 화단·장독대·화분 겨울 동해 방지 덮개',
          difficulty: '매우 쉬움 · 2분',
          materials: '끈 또는 집게',
          steps: ['버리려던 두꺼운 낡은 담요나 헌 이불을 야외 베란다의 월동 화분 주위에 둘러 줍니다.', '강추위가 온 날에만 감싸 두었다가 낮에 기온이 오르면 풀어 주어 식물을 지킵니다.']
        },
        {
          id: 'bedding-shelter-blanket',
          title: '겨울철 유기동물 보호소 바닥 이불 기부(솜이불 사전 확인 필수)',
          difficulty: '보통 · 10분',
          materials: '세탁·건조된 구멍 없는 얇은 담요·면 패드',
          steps: ['동물보호소는 고양이나 강아지가 뜯어먹을 수 있는 ‘두꺼운 솜이불·구스이불’을 거부하는 곳이 많습니다.', '기부 전 반드시 보호소 공지에서 ‘얇은 극세사 담요·면 패드 필요 여부’를 확인한 뒤 깨끗이 보내세요.']
        },
        {
          id: 'bedding-picnic-quilt',
          title: '공원에서 헌 패드 밑에 비닐 깔아 쓰는 피크닉 깔개',
          difficulty: '매우 쉬움 · 2분',
          materials: '재활용 비닐 또는 기존 방수 돗자리',
          steps: ['오염을 신경 쓰지 않고 막 깔 수 있는 낡은 누빔 이불이나 얇은 패드를 챙깁니다.', '잔디 습기 방지용 큰 비닐 위에 얹어 쓰면 훨씬 푹신한 나들이 자리가 됩니다.']
        }
      ]
    },
    {
      id: 'shoes-bag',
      name: '신발·가방',
      aliases: ['신발', '운동화', '슬리퍼', '구두', '가방', '백팩', '에코백', '지갑'],
      lifeCategory: 'textile',
      category: '의류·생활섬유',
      material: '섬유·합성피혁·고무·플라스틱 복합',
      recycleType: 'trash',
      badgeText: '수거함 기준 확인 또는 일반쓰레기',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '복합재질 품목으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '밑창이 닳지 않고 신을 수 있는 한 켤레 신발과 튼튼한 가방은 주변 의류수거함의 ‘신발·가방 수거 여부’ 표기를 확인해 넣을 수 있습니다. 바퀴 달린 가방, 장화, 망가지거나 젖은 신발·한 짝만 있는 신발은 재사용이 어려워 일반쓰레기(종량제봉투)로 배출하세요.',
        rinse: '흙·진흙·물기가 묻은 채 넣으면 다른 의류까지 오염되므로 털어내고 완전히 말립니다.',
        parts: '버릴 때는 분리할 수 있는 금속 고리·줄은 떼어내고 부피가 큰 여행가방(캐리어)은 지자체 대형폐기물로 신고합니다.',
        isTrash: '상태 양호 시 수거함 확인 후 배출 / 파손·오염·슬리퍼·장화는 일반쓰레기(종량제봉투)',
        caution: '캐리어 등 대형 가방은 종량제봉투에 억지로 넣기보다 지자체 대형폐기물 스티커 대상인지 확인하세요.',
        source: '환경부·지자체 생활폐기물 분리배출 기준'
      },
      reuse: [
        {
          id: 'shoes-garden-work',
          title: '비 오는 날·원예·세차 작업 전용 여분 신발',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['밑창이 조금 닳아 외출용으로 신기 애매해진 운동화나 슬리퍼를 따로 둡니다.', '비 오는 날 쓰레기 배출, 베란다 물청소, 세차할 때만 신어 새 신발 오염을 막습니다.']
        },
        {
          id: 'bag-eco-pouch',
          title: '천 가방·에코백을 분리배출 전용 운반 가방으로 지정',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['보풀이 일거나 얼룩이 져서 외출용으로 들기 어려운 에코백을 현관에 걸어 둡니다.', '집 안 유리병, 캔, 페트병을 담아 아파트 분리배출장으로 나르는 전용 가방으로 씁니다.']
        },
        {
          id: 'bag-closet-storage',
          title: '안 쓰는 백팩·파우치로 캠핑·비상·공구 정리함',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['지퍼가 멀쩡하지만 유행이 지나 안 메는 백팩이나 보조 가방을 깨끗이 털어 냅니다.', '차량용 비상용품, 휴대용 랜턴·배터리, 캠핑 소품 한 세트를 넣어 창고나 트렁크에 둡니다.']
        },
        {
          id: 'shoes-repair-donate',
          title: '깨끗이 세탁·밑창 보수 후 지역 나눔·기부하기',
          difficulty: '보통 · 15분',
          materials: '신발 세척 솔, 중성세제(수선 시 밑창 패치)',
          steps: ['밑창이 멀쩡하고 짝이 맞는 신발이나 가방은 먼지와 흙을 닦아 세탁·건조합니다.', '아름다운가게, 굿윌스토어 등 기부처 기준을 확인해 전달하거나 이웃 나눔에 내놓습니다.']
        },
        {
          id: 'shoes-lace-replace',
          title: '못 쓰는 운동화의 멀쩡한 신발끈·안창 떼어 여분으로 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['신발 본체는 찢어져 버리더라도 깨끗한 신발끈과 멀쩡한 쿠션 깔창은 빼둡니다.', '세탁해 두었다가 후드티·츄리닝 바지 빠진 허리끈을 끼우거나 다른 신발에 씁니다.']
        },
        {
          id: 'shoes-sole-chair-pad',
          title: '단단한 고무 슬리퍼·깔창 조각으로 가구 미끄럼·충격 패드',
          difficulty: '쉬움 · 5분',
          materials: '튼튼한 가위, 양면테이프',
          steps: ['더 이상 못 신는 폼·EVA 소재의 두꺼운 슬리퍼 바닥을 깨끗이 씻어 말립니다.', '가구 다리 크기나 방문 스토퍼 모양으로 잘라 의자 다리·문 닿는 벽면에 붙입니다.']
        },
        {
          id: 'shoes-rain-boot-planter',
          title: '구멍 뚫은 낡은 장화로 야외 테라스·베란다 화분 만들기',
          difficulty: '쉬움 · 10분',
          materials: '송곳 또는 드라이버, 마사토·배양토',
          steps: ['물이 새어 못 신게 된 아이·성인용 고무장화를 깨끗이 닦습니다.', '밑창 가장자리에 배수 구멍을 3~4개 뚫고 마사토와 흙을 채워 꽃이나 허브를 심습니다.']
        },
        {
          id: 'bag-eco-cushion-cover',
          title: '두꺼운 캔버스 에코백으로 45cm 방석·쿠션 커버 만들기',
          difficulty: '보통 · 15분',
          materials: '가위, 실과 바늘 또는 똑딱이 단추',
          steps: ['얼룩 없는 예쁜 프린팅의 튼튼한 에코백 손잡이를 가위로 잘라냅니다.', '안에 사이즈가 맞는 구겨진 소파 쿠션이나 낡은 방석을 쏙 끼워 넣습니다.', '윗입구를 안으로 접어 홈질하거나 똑딱이 단추를 달아 내구성 좋은 쿠션 커버로 씁니다.']
        },
        {
          id: 'bag-trunk-organiser',
          title: '안 쓰는 접이식 장바구니·보냉백을 차량 트렁크 정리함으로 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['네모지게 각 잡힌 낡은 타포린·장보기 튼튼한 가방을 차량 트렁크에 둡니다.', '워셔액, 우산, 장갑, 청소포가 굴러다니지 않게 담아 두는 정리 바구니로 활용합니다.']
        },
        {
          id: 'bag-hanger-organizer',
          title: '큰 에코백을 옷장 봉에 걸어 양말·속옷 보관 주머니 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: 'S자 고리 또는 옷걸이 1개',
          steps: ['손잡이가 긴 천 에코백을 S자 고리나 옷걸이에 걸어 옷장 문 안쪽이나 봉에 답니다.', '가벼운 모자, 목도리, 우산 등을 넣어 좁은 선반 공간을 대신해 씁니다.']
        },
        {
          id: 'bag-leather-strap-handle',
          title: '버리는 가방의 멀쩡한 어깨끈·카라비너 고리 떼어 재활용',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['가죽·천이 낡아 버리는 가방에서도 튼튼한 금속 D링, 버클, 탈부착 어깨끈은 분리합니다.', '끈이 끊어진 다른 가방에 연결하거나 우산·보틀 걸이 스트랩으로 다시 씁니다.']
        },
        {
          id: 'shoes-sandal-bath',
          title: '발볼 편한 낡은 슬리퍼는 베란다·욕실 청소 전용화로 전환',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['밖에서 신기 민망할 만큼 낡은 고무·플라스틱 슬리퍼를 깨끗이 씻습니다.', '세제와 락스를 쓰는 욕실 청소나 베란다 물청소 때 양말 젖지 않는 전용화로 씁니다.']
        }
      ]
    },
    {
      id: 'rubber-gloves',
      name: '고무장갑·실리콘 용품',
      aliases: ['고무장갑', '주방장갑', '실리콘주걱', '실리콘밀폐링', '실리콘뚜껑', '실리콘'],
      lifeCategory: 'kitchen-bath',
      category: '주방·욕실용품',
      material: '천연고무·니트릴·실리콘',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (종량제봉투)',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '재활용 비대상 품목으로 산정 제외',
      co2Source: null,
      recycling: {
        method: '고무장갑이나 실리콘 주걱·냄비받침·반찬통 고무패킹은 플라스틱(PP/PE/PET)과 녹는 성질이 달라 재활용 선별이 되지 않습니다. 물기를 제거해 일반쓰레기(종량제봉투)로 배출하세요.',
        rinse: '물기와 음식물 찌꺼기를 씻어 말린 뒤 버리면 악취를 줄일 수 있습니다.',
        parts: '실리콘 주걱에 나무·플라스틱 손잡이가 나사로 분리되면 손잡이 재질만 따로 확인합니다.',
        isTrash: '고무장갑·라텍스 장갑·실리콘 주방도구 전체 일반쓰레기(종량제봉투)',
        caution: '탄력이 있는 실리콘·고무 제품을 플라스틱류로 넣으면 선별 공정에서 이물질로 분류됩니다.',
        source: '환경부 「내 손안의 분리배출」 가이드'
      },
      reuse: [
        {
          id: 'gloves-jar-grip',
          title: '꽉 잠긴 유리병 뚜껑 여는 미끄럼 방지 패드',
          difficulty: '매우 쉬움 · 1분',
          materials: '가위',
          steps: ['구멍이 나 설거지용으로 못 쓰는 고무장갑의 손바닥 면을 10×10cm 크기로 오립니다.', '주방 서랍에 넣어 두고 잼·피클 병뚜껑이 헛돌 때 뚜껑 위에 덧대어 돌려 엽니다.']
        },
        {
          id: 'gloves-rubber-bands',
          title: '팔뚝·소매 부분 잘라 만든 두꺼운 다용도 고무밴드',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['고무장갑의 손목 위 소매 부분을 가위로 1~2cm 간격의 고리 모양으로 여러 개 자릅니다.', '일반 얇은 노란 고무줄보다 쉽게 끊어지지 않아 큰 포장지·우산·매트 묶는 데 씁니다.']
        },
        {
          id: 'gloves-pet-hair-remove',
          title: '패브릭 소파·카펫 머리카락 및 반려동물 털 제거',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['돌기가 있는 구멍 난 고무장갑 한 짝을 손에 그대로 낍니다.', '소파나 이불 위를 마찰 주듯 한 방향으로 쓸어 내리면 박힌 털과 먼지가 돌돌 뭉쳐 나옵니다.']
        },
        {
          id: 'gloves-dirty-clean',
          title: '손가락만 뚫린 장갑을 변기·하수구·염색 작업용으로 전환',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['물에 완전히 젖으면 안 되는 설거지용과 분리해 청소용 보관함에 넣습니다.', '머리 염색, 신발 솔질, 화장실 타일 락스 청소처럼 손 피부 보호가 필요한 작업에 씁니다.']
        },
        {
          id: 'gloves-board-pad',
          title: '흔들리는 도마·혼합 그릇 아래 미끄럼 방지 깔개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['넓고 도톰한 헌 실리콘 냄비받침이나 장갑 손바닥 조각을 깨끗이 씻습니다.', '칼질 시 밀리는 가벼운 플라스틱 도마나 거품질할 볼 바닥 아래에 한 장 깔아 둡니다.']
        },
        {
          id: 'gloves-chair-pad',
          title: '가벼운 가구·의자 다리 소음·미끄럼 막이 패드',
          difficulty: '쉬움 · 5분',
          materials: '가위, 양면테이프 또는 접착제',
          steps: ['두꺼운 실리콘 조각이나 고무장갑 등판을 가구 다리 바닥 크기로 동그랗게 오립니다.', '작은 화분 받침이나 미끄러지는 책꽂이 다리 바닥에 붙여 미끄럼과 소음을 막습니다.']
        },
        {
          id: 'gloves-lint-broom',
          title: '빗자루·밀대 끝에 씌워 머리카락 모으는 고무 띠',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['고무장갑 손목 부분을 잘라 넓은 링 모양 띠로 만든 뒤 평평한 밀대 바닥에 감습니다.', '거실 바닥을 밀면 고무 마찰 덕분에 날리는 먼지 대신 머리카락을 조용히 끌어모읍니다.']
        },
        {
          id: 'gloves-clothes-hanger',
          title: '옷걸이 양쪽 어깨에 끼워 미끄럼 막는 고무 밴드',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['매끄러운 플라스틱 옷걸이에서 니트나 실크 블라우스가 흘러내릴 때 유용합니다.', '고무장갑 손목에서 잘라낸 고무 고리를 옷걸이 양끝 어깨에 하나씩 감아 둡니다.']
        },
        {
          id: 'gloves-door-cushion',
          title: '방문 쾅 닫힘 및 손 끼임 방지 문고리 고무 완충 커버',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['고무장갑의 손목~팔뚝 통을 잘라 문고리 앞뒤 두 손잡이에 X자로 걸어 둡니다.', '고무 두께가 문 틈새 걸림쇠와 문틀 사이에 닿아 소음을 줄여 줍니다.']
        },
        {
          id: 'gloves-hose-protect',
          title: '날카로운 공구 손잡이·철사 감싸는 손 보호 그립',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위, 테이프',
          steps: ['자루가 미끄럽거나 겉피복이 벗겨진 원예 가위·드라이버 손잡이에 씁니다.', '고무장갑 팔뚝 조각이나 실리콘 밴드를 손잡이에 팽팽하게 감아 손 물집을 예방합니다.']
        },
        {
          id: 'gloves-sponge-scrub',
          title: '돌기 있는 장갑 조각으로 감자·우엉 흙 껍질 문지르기',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위 (깨끗하고 찢어지지 않은 새것에 가까운 조리/고무장갑만)',
          steps: ['음식 조리 전용으로 쓰던 깨끗한 실리콘 장갑이 한 짝만 남아 짝이 없을 때 활용합니다.', '물에 불린 햇감자나 고구마의 흙과 얇은 껍질을 장갑 손바닥 돌기로 살살 비벼 벗깁니다.']
        },
        {
          id: 'gloves-coin-tray',
          title: '자동차 콘솔·현관 열쇠 소리 방지 실리콘 깔개',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['낡았지만 깨끗한 실리콘 냄비받침·뚜껑을 차 안 수납함 바닥 크기로 오립니다.', '동전이나 선글라스를 올려 두어도 주행 중 달그락거리는 소리가 나지 않습니다.']
        }
      ]
    },
    {
      id: 'frying-pan',
      name: '프라이팬·냄비',
      aliases: ['프라이팬', '후라이팬', '냄비', '스텐냄비', '양은냄비', '코팅팬', '뚝배기'],
      lifeCategory: 'kitchen-bath',
      category: '주방·욕실용품',
      material: '금속(알루미늄·스테인리스) + 베이클라이트 손잡이',
      recycleType: 'recycle',
      badgeText: '고철류(손잡이 분리·지자체 기준 확인)',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '생활 조리도구로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '스테인리스 냄비·알루미늄 냄비·금속 프라이팬 본체는 고철류(금속류)로 배출합니다. 다만 나사로 분리되는 플라스틱·나무 손잡이는 최대한 떼어 일반쓰레기로 버리고, 손잡이가 일체형이거나 소형 가전·불연물 기준이 다른 경우 지자체(아파트 수거장)의 고철류 배출 가능 여부를 확인하세요.',
        rinse: '눌어붙은 기름과 음식물 찌꺼기를 닦아낸 뒤 배출합니다.',
        parts: '내열유리 뚜껑이나 도자기 뚝배기는 고철이 아니라 불연성 폐기물(지자체 불연성 마대 등)로 따로 버려야 합니다.',
        isTrash: '금속 냄비·팬 본체는 고철류 / 분리 불가 심한 복합·도자기 뚝배기·내열유리 뚜껑은 불연성·일반쓰레기 확인',
        caution: '뚝배기·세라믹 냄비와 내열유리 뚜껑은 일반 유리병과 녹는 온도가 달라 유리병 재활용함으로 넣으면 안 됩니다.',
        source: '환경부 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'pan-plant-pot-base',
          title: '구멍 뚫리지 않은 낡은 냄비를 다육·실외 화분 커버로 쓰기',
          difficulty: '쉬움 · 5분',
          materials: '배수층용 자갈·마사토(또는 플라스틱 속화분)',
          steps: ['코팅이 벗겨져 요리에 쓰면 안 되는 낡은 냄비를 깨끗이 씻어 말립니다.', '냄비 안쪽에 작은 플라스틱 화분 그대로 넣거나 바닥에 굵은 자갈을 깔아 커버로 씁니다.', '물 넘침을 막고 튼튼한 금속 질감 덕분에 베란다 인테리어 소품이 됩니다.']
        },
        {
          id: 'pan-garden-tray',
          title: '베란다 원예·흙 분갈이·비료 섞기 작업 쟁반',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['바닥이 넓고 가장자리 턱이 있는 못 쓰는 프라이팬 손잡이를 잡기 편하게 둡니다.', '작은 화분 분갈이를 할 때 팬 안에서 상토, 마사토, 거름을 덜어 섞습니다.', '흙이 베란다 타일 바닥에 흩어지지 않고 남은 흙도 팬을 기울여 붓기 좋습니다.']
        },
        {
          id: 'pan-lid-steam-shield',
          title: '멀쩡한 냄비 유리뚜껑을 다른 크기 팬·그릇 덮개로 사용',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['프라이팬·냄비 본체는 수명을 다해 배출하더라도 유리·스텐 뚜껑은 크기를 재어 남깁니다.', '뚜껑이 없는 다른 팬이나 볶음 요리 시 기름 튐과 수분 날림 방지 덮개로 씁니다.']
        },
        {
          id: 'pan-recoating-service',
          title: '코팅만 벗겨진 튼튼한 본체는 전문 재코팅·연마 맡기기',
          difficulty: '보통 · 별도 확인',
          materials: '추가 준비물 없음 (튼튼한 주물·통스텐·두꺼운 알루미늄 팬)',
          steps: ['바닥 변형이 없고 묵직한 고가 주물·코팅 팬이라면 버리기 전에 재코팅 업체를 확인합니다.', '불소수지 코팅을 새로 입히거나 스테인리스 팬의 눌어붙음을 전문 연마하면 새것처럼 오래 씁니다.']
        },
        {
          id: 'pan-handle-remove-store',
          title: '분리 가능한 손잡이·나사 부속은 예비 부품으로 보관',
          difficulty: '쉬움 · 5분',
          materials: '십자 드라이버',
          steps: ['프라이팬을 고철류로 버리기 전 나사를 풀어 분리되는 손잡이와 와셔를 챙깁니다.', '집에 있는 다른 냄비·팬 손잡이 나사가 헐거워졌을 때 호환 부품으로 갈아 끼웁니다.']
        },
        {
          id: 'pan-mosquito-incense',
          title: '테라스·캠핑용 모기향·숯불 화로 받침 철판',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['타지 않는 금속 재질의 낡은 작은 프라이팬을 야외 캠핑이나 테라스에 둡니다.', '모기향 받침이나 작은 촛불, 소형 숯 착화 시 나무 테이블 열 손상을 막는 바닥 판으로 씁니다.']
        },
        {
          id: 'pan-tool-wash-basin',
          title: '기름 묻은 공구·자전거 부품 솔벤트 세척 대야',
          difficulty: '매우 쉬움 · 2분',
          materials: '세척솔',
          steps: ['주방용품과 완전히 분리해 창고·베란다에 두고 더 이상 요리에 쓰지 않도록 표시합니다.', '자전거 체인, 낚시 도구, 붓 등 기름진 공구를 닦아 내는 전용 작업통으로 씁니다.']
        },
        {
          id: 'pan-cast-iron-rust',
          title: '녹슨 무쇠·주물 팬은 녹 제거 후 시즈닝해서 살려 쓰기',
          difficulty: '보통 · 30분',
          materials: '굵은 소금, 식용유(또는 발연점 높은 오일), 키친타월',
          steps: ['불소 코팅 없는 순수 무쇠·철팬이 녹슬었다면 코팅 손상이 아니므로 버리지 않아도 됩니다.', '철수세미와 굵은 소금으로 녹을 문질러 씻어낸 뒤 약불로 물기를 바짝 날립니다.', '기름을 아주 얇게 3번 구워 길들이면(시즈닝) 평생 다시 쓸 수 있습니다(단, 코팅팬은 시즈닝 금지).']
        },
        {
          id: 'pan-ice-melt-salt',
          title: '겨울철 현관 밖 염화칼슘·모래 보관 및 뿌리는 삽 대용',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['작은 편수냄비나 손잡이 달린 깊은 낡은 냄비를 눈 오는 날 현관 밖에 둡니다.', '눈 치울 때 제설 모래나 염화칼슘을 손 대지 않고 퍼서 뿌리는 용기로 유용합니다.']
        },
        {
          id: 'pan-craft-dye-pot',
          title: '천연 염색·밀랍·비누 공예 전용 냄비로 지정',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['코팅이 손상되지 않은 낡은 스텐·법랑 냄비를 식용과 분리해 공예 전용으로 라벨링합니다.', '양파 껍질 천연 염색, 헌 양초 녹이기, 비누 베이스 중탕 작업 전용으로 계속 사용합니다.']
        }
      ]
    },
    {
      id: 'cosmetic-tube',
      name: '화장품 튜브·치약 용기',
      aliases: ['치약', '치약튜브', '화장품통', '화장품용기', '선크림', '폼클렌징', '로션통', '샴푸펌프', '세제통'],
      lifeCategory: 'kitchen-bath',
      category: '주방·욕실용품',
      material: '복합재질 튜브(OTHER) / 플라스틱 + 금속 스프링',
      recycleType: 'trash',
      badgeText: '펌프·복합튜브 확인 후 분리 또는 일반쓰레기',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '재질 다양성으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '재질 표기(PP/PE/PET 등)를 먼저 확인하세요. 샴푸·로션용 단일 플라스틱(PP/PE/PET) 본체는 씻어서 플라스틱류로 배출하고, 내부에 금속 스프링이 들어 있는 펌프 꼭지는 일반쓰레기(종량제봉투)로 버립니다. 치약·화장품 튜브처럼 ‘OTHER’ 표시가 있거나 안쪽 내용물을 씻어내기 어려운 소형 튜브는 일반쓰레기로 배출하세요.',
        rinse: '큰 플라스틱 통은 물로 헹구어 거품·유분기를 없앤 뒤 말립니다. 내용물이 굳어 남거나 세척이 안 되는 미니 샘플·립밤 통은 일반쓰레기로 분류합니다.',
        parts: '스포이드(유리+고무), 펌프 노즐(스프링), 거울·자석이 붙은 팩트 케이스는 재질이 섞여 있어 가능한 부품을 떼고 나머지 복합 부품은 일반쓰레기로 버립니다.',
        isTrash: '단일재질 플라스틱 본체(세척 가능 시)는 플라스틱류 / 펌프·복합튜브·작은 화장품 샘플은 일반쓰레기(종량제봉투)',
        caution: '다 쓴 샴푸·세제 통의 펌프를 본체째 플라스틱류에 넣으면 안쪽 금속 스프링 때문에 재활용이 방해됩니다.',
        source: '환경부·지자체 생활계 포장재 분리배출 안내'
      },
      reuse: [
        {
          id: 'cosmetic-cut-last-drop',
          title: '튜브 배를 잘라 남은 내용물 끝까지 알뜰히 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['다 짠 것 같은 로션·선크림·핸드크림 튜브 중간을 가위로 반 자릅니다.', '튜브 위아래 끝까지 남은 크림을 긁어 모아 3~4일 더 사용합니다.', '자른 두 부분을 서로 겹쳐 덮어 두면 남은 양이 마르지 않고 알뜰히 비워집니다.']
        },
        {
          id: 'cosmetic-refill-bottle',
          title: '작동하는 펌프·스프레이 공병을 리필 전용 용기로 계속 쓰기',
          difficulty: '매우 쉬움 · 3분',
          materials: '따뜻한 물, 리필 세제·샴푸 파우치',
          steps: ['다 쓴 샴푸·주방세제 펌프 용기에 따뜻한 물을 반 채우고 흔들어 거품 없이 씻습니다.', '거꾸로 세워 물기를 말린 뒤 대용량 리필 파우치나 리필 스테이션 제품을 채웁니다.', '튼튼한 펌프 본체를 버리지 않고 여러 해 반복 사용합니다.']
        },
        {
          id: 'cosmetic-brand-return',
          title: '화장품 공병 수거 매장·지자체 분리수거 프로그램 활용',
          difficulty: '쉬움 · 5분',
          materials: '장바구니',
          steps: ['가정에서 재활용이 어려운 복합 화장품 용기는 내부를 물로 비우고 건조합니다.', '브랜드 매장 공병 수거함이나 지역 제로웨이스트 숍 공병 회수 창구를 확인해 반납합니다.']
        },
        {
          id: 'cosmetic-tooth-paste-silver',
          title: '남은 치약으로 욕실 수전 물때·운동화 고무 테두리 닦기',
          difficulty: '매우 쉬움 · 3분',
          materials: '헌 칫솔',
          steps: ['거의 다 쓴 치약 튜브 끝을 잘라 안에 붙어 있는 소량의 치약을 헌 칫솔에 묻힙니다.', '물때가 낀 욕실 수도꼭지, 거울 모서리, 운동화 흰 고무 밑창을 문지릅니다.', '미지근한 물로 헹구면 연마제 성분 덕분에 반짝이게 닦입니다.']
        },
        {
          id: 'cosmetic-mist-plant',
          title: '미스트·토너 공병 깨끗이 씻어 화분 잎 분무기 쓰기',
          difficulty: '매우 쉬움 · 3분',
          materials: '따뜻한 물',
          steps: ['안개 분사가 부드러운 스킨·미스트 스프레이 병을 세제로 3~4회 씻고 맑은 물을 반복 분사해 잔여 성분을 뺍니다.', '정수물·실온 물을 채워 습도를 좋아하는 고사리·몬스테라 잎 분무기로 씁니다.']
        },
        {
          id: 'cosmetic-travel-decant',
          title: '작은 크림 단지 공병 소독해 여행용 귀걸이·상비약 통 쓰기',
          difficulty: '매우 쉬움 · 3분',
          materials: '주방세제, 마른 천',
          steps: ['투명하거나 튼튼한 수분크림 단지 공병 내부를 세제로 닦고 알코올 스왑이나 물로 헹궈 건조합니다.', '식품·먹거리에는 쓰지 말고 귀걸이, 반지, 머리끈, 밴드를 넣는 여행용 소품 통으로 씁니다.']
        },
        {
          id: 'cosmetic-cut-tube-scoop',
          title: '부드러운 화장품 튜브 몸통 잘라 싱크대·배수구 긁개 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['다 쓰고 씻은 넙적한 선크림·클렌징 튜브의 위아래를 자르고 옆을 펼쳐 플라스틱 판으로 만듭니다.', '적당한 7×10cm 카드로 자른 뒤 프라이팬 기름 긁개나 창틀 모서리 찌든 때 긁개로 씁니다.']
        },
        {
          id: 'cosmetic-paint-dropper',
          title: '스포이드·튜브 공병 씻어 공예 물감·원예 액비 희석 스포이드 쓰기',
          difficulty: '쉬움 · 5분',
          materials: '따뜻한 물, 세제',
          steps: ['세럼·앰플에 들어 있던 유리 스포이드를 세제로 깨끗이 씻어 완전히 말립니다.', '화분용 액체 영양제를 물에 희석할 때 1~2방울 정량 계량하거나 수채화 물감 덜기에 씁니다.']
        },
        {
          id: 'cosmetic-shampoo-water',
          title: '바닥에 조금 남은 샴푸·바디워시 통에 물 섞어 손세정제·청소 세제 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '물',
          steps: ['펌프로 더 이상 안 올라오는 샴푸·바디워시·세탁세제 통에 물을 1/5 정도 부어 흔듭니다.', '거품을 내어 욕실 바닥 세면대 청소, 변기 솔질, 걸레 빨래용 세제로 남김없이 씁니다.']
        },
        {
          id: 'cosmetic-lipbalm-case',
          title: '립밤·스틱 공병 세척해 고체 왁스·가죽 보호밤 휴대 통 쓰기',
          difficulty: '쉬움 · 5분',
          materials: '면봉, 따뜻한 물',
          steps: ['립밤이나 선스틱 공병 밑바닥을 끝까지 올려 면봉으로 잔여물을 닦아낸 뒤 씻어 말립니다.', '구두·가죽 가방 흠집 막이용 바세린/밀랍이나 작은 바늘·실 휴대 보관 통으로 활용합니다.']
        }
      ]
    },
    {
      id: 'pen-stationery',
      name: '볼펜·형광펜·문구류',
      aliases: ['볼펜', '펜', '샤프', '형광펜', '매직', '사인펜', '네임펜', '수정테이프'],
      lifeCategory: 'stationery',
      category: '문구·종이·생활잡화',
      material: '플라스틱 + 잉크심 + 금속 스프링·촉 복합',
      recycleType: 'trash',
      badgeText: '일반쓰레기 (지자체·수거함 예외)',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '소형 복합재질 문구류로 산정 제외',
      co2Source: null,
      recycling: {
        method: '볼펜·샤프·형광펜·수정테이프는 크기가 작고 몸통 플라스틱 안에 잉크심·금속 스프링·펜촉 등 여러 재질이 섞여 있어 일반 플라스틱 재활용으로 선별되지 않습니다. 일반쓰레기(종량제봉투)로 배출하세요.',
        rinse: '별도 세척은 필요하지 않으나 잉크가 새지 않도록 뚜껑을 닫아 버립니다.',
        parts: '일부 지자체, 학교, 대형 문구점이나 환경 캠페인에서 운영하는 ‘폐필기구 전용 수거함’이 근처에 있다면 수거함 기준에 맞춰 모아 넣을 수 있습니다.',
        isTrash: '일반 가정 배출은 일반쓰레기(종량제봉투) / 지역 필기구 전용 수거함 있을 때만 분리 수거',
        caution: '크기가 손가락만 한 작은 플라스틱 문구는 선별 라인의 구멍 아래로 빠져 재활용되지 못하고 잔재물이 됩니다.',
        source: '환경부 분리배출 질의응답 및 소형 문구류 처리 기준'
      },
      reuse: [
        {
          id: 'pen-refill-ink',
          title: '잉크만 다 쓴 볼펜은 리필심 갈아 끼워 몸통 계속 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '호환 리필심',
          steps: ['볼펜 뚜껑이나 노크 뒤쪽을 돌려 다 쓴 잉크 심의 규격과 길이를 확인합니다.', '호환되는 리필심만 구입해 교체하고 튼튼한 볼펜 몸통은 버리지 않고 계속 사용합니다.']
        },
        {
          id: 'pen-unstick-tip',
          title: '굳어서 안 나오는 볼펜 촉 되살려 끝까지 사용하기',
          difficulty: '쉬움 · 2분',
          materials: '미지근한 물(또는 지우개·스크랩 종이)',
          steps: ['잉크가 남아 있는데 글씨가 끊기는 경우 촉 끝만 미지근한 물에 20초 담갔다 닦아 줍니다.', '지우개 표면이나 거친 종이 위에 원을 그리듯 부드럽게 그어 막힌 잉크를 풀어 끝까지 씁니다.']
        },
        {
          id: 'pen-plant-label',
          title: '다 쓴 빈 펜대 세척해 작은 화분 이름표·새싹 지지대 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '종이 스티커 또는 마스킹 테이프',
          steps: ['안쪽 잉크 심과 금속 스프링을 모두 빼내어 빈 플라스틱 껍질만 씻어 둡니다.', '윗부분에 마스킹 테이프 깃발을 붙여 식물 이름을 적은 뒤 작은 화분 흙에 꽂아 씁니다.', '줄기가 약한 모종이나 다육이 곁에 세우는 지지 막대로도 적합합니다.']
        },
        {
          id: 'pen-collect-campaign',
          title: '다 쓴 필기구 모아 지역 업사이클링 수거함 전달하기',
          difficulty: '쉬움 · 5분',
          materials: '보관용 빈 통이나 상자',
          steps: ['집에서 볼펜 1~2자루씩 일반쓰레기로 버리지 않고 전용 필통에 따로 모아 둡니다.', '학교, 대형 문구점, 지역 제로웨이스트 숍의 폐필기구 수거 캠페인을 확인해 전달합니다.']
        },
        {
          id: 'pen-spring-spare',
          title: '버리는 노크형 볼펜 속 작은 금속 스프링 챙겨 예비품 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['완전히 수명이 다한 노크식 볼펜을 버리기 전 안쪽의 작은 스테인리스 스프링을 빼둡니다.', '다른 볼펜 수리나 장난감 건전지 접점, 공예 모형 탄성 부품이 필요할 때 씁니다.']
        },
        {
          id: 'pen-thread-bobbin',
          title: '빈 펜대를 낚싯줄·리본·실 감아두는 정리 막대(보빈) 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '스카치테이프',
          steps: ['잉크 심을 뺀 매끈한 원통 펜대 끝에 리본, 마끈, 뜨개 자투리 실 끝을 테이프로 붙입니다.', '펜대를 돌돌 돌려 실을 감아 두면 필통이나 서랍 속에서 줄이 엉키지 않습니다.']
        },
        {
          id: 'pen-clay-stylus',
          title: '잉크 다 쓴 펜촉을 점토·공예 도안 선 긋기(스타일러스) 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['잉크가 완전히 말라 전혀 나오지 않는 둥근 볼펜 끝을 닦아 냅니다.', '점토 공예에서 세밀한 선을 새기거나 먹지를 대고 그림 본을 베껴 꾹 눌러 그릴 때 씁니다.']
        },
        {
          id: 'pen-marker-watercolor',
          title: '흐려진 수성 사인펜·형광펜 물에 우려 수채 물감 놀이 쓰기',
          difficulty: '쉬움 · 10분',
          materials: '작은 물컵, 도화지 (무독성 수성 사인펜만 해당)',
          steps: ['잘 안 나오는 어린이용 수성 사인펜이나 형광펜 팁을 물 조금 담은 컵에 담급니다.', '물 속에 스며 나온 파스텔 색깔 물을 붓에 묻혀 카드나 그림 채색용 수채 물감으로 씁니다.']
        }
      ]
    },
    {
      id: 'notebook-paper',
      name: '공책·책·서류',
      aliases: ['공책', '노트', '책', '전공책', '서류', '프린트', 'A4용지', '달력', '스프링노트'],
      lifeCategory: 'stationery',
      category: '문구·종이·생활잡화',
      material: '종이류 (스프링·코팅 표지 분리 필요)',
      recycleType: 'recycle',
      badgeText: '스프링·비닐코팅 제거 후 종이류',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '지류 규격·구성 다양성으로 산정 제외',
      co2Source: null,
      recycling: {
        method: '책·공책·신문지·프린트 용지는 물에 젖지 않게 끈으로 묶거나 상자에 담아 종이류로 배출합니다. 스프링 노트의 플라스틱·철제 스프링, 비닐 코팅된 책 겉표지, 찢어진 부속 인덱스 필름은 반드시 제거해 각 재질 또는 일반쓰레기로 나누어 버리세요.',
        rinse: '물·음료·기름에 젖었거나 음식물이 묻은 종이는 종이류 재활용이 불가합니다.',
        parts: '세단기로 잘게 자른 파쇄 종이는 날리거나 선별이 어려워 지자체에 따라 종이류 묶음 또는 일반쓰레기 기준이 다르므로 안내를 확인하고, 부직포·금박·비닐 코팅 표지는 일반쓰레기로 버립니다.',
        isTrash: '깨끗한 순수 종이류는 재활용(종이류) / 비닐코팅 표지·오염된 종이·이물질 스티커 부착면은 일반쓰레기',
        caution: '영수증(감열지)이나 택배 운송장, 포스트잇 접착면이 많이 붙은 종이는 종이 품질을 떨어뜨리므로 떼어내고 배출하세요.',
        source: '환경부 「재활용품 분리배출 가이드라인」'
      },
      reuse: [
        {
          id: 'notebook-scratch-pad',
          title: '단면 이면지·공책 빈 장 모아 책상용 메모장 만들기',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위, 더블클립 집게(또는 스테이플러)',
          steps: ['한 면만 인쇄된 A4 서류나 다 쓴 공책에 남은 백지를 깔끔하게 떼어냅니다.', '4등분으로 잘라 반듯하게 쌓은 뒤 윗면을 집게로 집어 책상용 메모지로 씁니다.']
        },
        {
          id: 'notebook-book-share',
          title: '상태 좋은 책은 지역 도서관·공유서가·이웃과 나누기',
          difficulty: '쉬움 · 10분',
          materials: '추가 준비물 없음',
          steps: ['다 읽고 소장하지 않을 깨끗한 소설이나 전공 서적의 메모·책갈피를 뺍니다.', '지역 작은 도서관 기증, 아파트 공유 책장, 중고서점 매입을 통해 새 독자를 연결합니다.']
        },
        {
          id: 'notebook-paper-filler',
          title: '낡은 인쇄물·신문지 구겨 신발 습기 제거·택배 완충재 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['비 온 날 젖은 운동화 속에 종이를 헐렁하게 말아 넣어 습기와 냄새를 빼는 데 씁니다.', '중고 물품 배송 시에는 종이를 느슨하게 구겨 상자 틈새 충격 흡수 완충재로 채웁니다.']
        },
        {
          id: 'notebook-origami-tag',
          title: '지난 달력·두꺼운 표지로 책갈피·선물 메시지 태그 만들기',
          difficulty: '쉬움 · 5분',
          materials: '가위, 펀치, 마끈',
          steps: ['그림이나 타이포가 예쁜 벽걸이 달력·공책 속지를 직사각형(4×12cm)으로 오립니다.', '윗쪽에 펀치로 작은 구멍을 뚫고 자투리 실이나 마끈을 매듭지어 책갈피나 선물 태그로 씁니다.']
        },
        {
          id: 'notebook-window-clean',
          title: '신문지·부드러운 인쇄 용지로 거울·유리창 물얼룩 닦기',
          difficulty: '매우 쉬움 · 2분',
          materials: '분무기 물(또는 유리세정제 소량)',
          steps: ['유리창이나 욕실 거울에 물 분무기를 가볍게 뿌립니다.', '손으로 뭉친 헌 신문지나 잉크 덜 묻어나는 부드러운 종이로 문지르면 보풀 없이 투명해집니다.']
        },
        {
          id: 'notebook-oil-drain',
          title: '깨끗한 무인쇄 A4·한지 이면지로 튀김·전 기름 흡수 받침',
          difficulty: '매우 쉬움 · 1분',
          materials: '키친타월 1장(식품 위생용)',
          steps: ['인쇄가 전혀 없는 깨끗한 흰 이면지나 종이를 접시 바닥에 깔고 위에 키친타월 한 장만 얹습니다.', '튀김이나 부침개 아래 두면 여러 장의 키친타월을 아끼면서도 기름을 깔끔히 흡수합니다.']
        },
        {
          id: 'notebook-desk-trash-box',
          title: '다 쓴 공책·전단지 한 장 접어 만든 탁상용 미니 종이통',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['잡지나 A4 이면지 한 장을 직사각형 종이상자 접기 방식으로 30초 만에 접습니다.', '식탁 위 멸치·새우 껍질 받침이나 책상 위 연필 부스러기 통으로 쓰고 함께 정리합니다.']
        },
        {
          id: 'notebook-herb-press',
          title: '두꺼운 헌 책·사전 사이에 나뭇잎·꽃 눌러 압화 만들기',
          difficulty: '매우 쉬움 · 3분(건조 별도)',
          materials: 'A4 이면지 2장',
          steps: ['산책길에 주운 떨어져 있는 예쁜 단풍잎이나 작은 꽃의 물기를 닦습니다.', '책 페이지 보호용 이면지 사이에 꽃을 끼워 안 보는 두꺼운 헌 책 중간에 넣고 일주일 누릅니다.', '말린 압화를 엽서나 책갈피에 붙여 자연 소품으로 장식합니다.']
        },
        {
          id: 'notebook-fridge-liner',
          title: '냉장고 채소칸·신발장 바닥 습기·흙 방지 라이너',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위(크기 조절 시)',
          steps: ['지난 벽걸이 달력이나 신문지를 냉장고 서랍·신발장 선반 바닥 크기에 맞게 자릅니다.', '흙이 떨어지는 감자칸이나 신발 밑창 자국 나는 선반 위에 깔아 교체하며 청소 부담을 줄입니다.']
        },
        {
          id: 'notebook-envelope-diy',
          title: '달력·잡지 화보 페이지 접어 튼튼한 수제 편지·현금 봉투',
          difficulty: '쉬움 · 10분',
          materials: '가위, 딱풀',
          steps: ['다 지난 달력이나 감각적인 잡지 페이지를 22×28cm 크기로 오립니다.', '기존 편지 봉투 한 개를 펼쳐 본으로 대고 접선대로 접어 풀칠해 나만의 봉투를 만듭니다.']
        },
        {
          id: 'notebook-paint-mat',
          title: '물감·본드·매니큐어 작업 시 책상 보호 일회용 매트',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['큰 벽걸이 달력이나 넓은 신문지를 책상 작업 공간 위에 2~3장 겹쳐 깔아 둡니다.', '수리 본드나 물감이 튀어도 가구가 상하지 않고 마른 뒤 접어 치우면 됩니다.']
        },
        {
          id: 'notebook-seedling-cup',
          title: '신문지·공책 종이 접어 만드는 토분용 썩는 종이 포트',
          difficulty: '쉬움 · 5분',
          materials: '유리컵(원통 틀용), 상토, 씨앗',
          steps: ['코팅 없는 순수 신문지나 이면지를 반 접어 유리컵 겉면에 돌돌 말고 바닥을 접어 넣습니다.', '컵을 빼고 흙과 씨앗을 심어 창가에서 키웁니다.', '모종이 자라면 종이 컵을 벗기지 않고 통째로 화단 흙에 심어 뿌리 몸살을 막습니다.']
        },
        {
          id: 'notebook-smudge-guard',
          title: '연필·색연필 그림 그릴 때 손 날 번짐 방지 깔개 종이',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['오래된 서류나 공책 낱장 반 크기를 스케치 시 손목 아래에 대고 그립니다.', '손에 땀이나 흑연·파스텔 가루가 묻어 그림이 얼룩지는 것을 깔끔하게 막습니다.']
        },
        {
          id: 'notebook-dustpan-scoop',
          title: '깨진 유리 미세 가루·바닥 먼지 쓸어 담는 종이 쓰레받기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['두꺼운 공책 표지나 홍보 전단지의 한 면 끝부분을 바닥에 팽팽히 밀착시킵니다.', '빗자루로 바닥 가루나 흙을 종이 위로 쓸어 올려 그대로 털어 버립니다.']
        },
        {
          id: 'notebook-wrapping-paper',
          title: '무늬 예쁜 잡지·신문·도면지 활용한 레트로 선물 포장지',
          difficulty: '쉬움 · 5분',
          materials: '마스킹 테이프, 마끈',
          steps: ['외국어 기사 신문, 무지 크래프트 서류, 예쁜 화보 종이를 다림질하듯 손으로 폅니다.', '작은 책이나 비누 선물을 깔끔하게 감싸고 마끈을 두르면 감성 포장이 완성됩니다.']
        },
        {
          id: 'notebook-ripen-wrap',
          title: '덜 익은 토마토·키위 개별 감싸서 무름 없이 후숙하기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['금방 무르기 쉬운 복숭아, 토마토, 키위 하나씩을 코팅 없는 신문지나 이면지로 쌉니다.', '수분 증발과 에틸렌 발산을 적당히 조절해 상처 없이 고르게 익도록 돕습니다.']
        },
        {
          id: 'notebook-notebook-combine',
          title: '조금 쓰고 남긴 공책 여러 권 빈 장만 모아 새 노트 1권 엮기',
          difficulty: '보통 · 15분',
          materials: '가위, 송곳, 튼튼한 실과 바늘(또는 집게)',
          steps: ['몇 장만 쓰고 구석에 쌓아 둔 여러 권의 공책에서 깨끗한 빈 종이만 분리합니다.', '크기를 맞춰 반으로 접어 겹친 뒤 접힌 선에 구멍을 내어 실로 중철 바느질로 엮습니다.', '표지용으로 두꺼운 공책 겉지를 씌우면 나만의 업사이클링 노트가 됩니다.']
        },
        {
          id: 'notebook-pan-grease-wipe',
          title: '구겨진 폐서류로 설거지 전 후라이팬 찌꺼기 먼저 닦아내기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['오래된 서류나 이면지를 작게 잘라 싱크대 옆 통에 모아 둡니다.', '카레, 양념고기, 식용유 묻은 팬을 세척하기 전 종이로 싹 훑어 닦고 비웁니다.', '수질 오염과 키친타월 사용을 동시에 줄일 수 있습니다.']
        },
        {
          id: 'notebook-paper-beads',
          title: '색깔 화려한 잡지·전단지 말아 만드는 종이 구슬 팔찌·발',
          difficulty: '보통 · 25분',
          materials: '자, 가위, 이쑤시개, 딱풀, 실',
          steps: ['광택 있고 색이 예쁜 잡지 한 장을 밑변 2cm, 높이 20cm의 길쭉한 삼각형 여러 개로 자릅니다.', '넓은 밑변부터 이쑤시개에 대고 돌돌 말아 뾰족한 끝을 풀로 붙입니다.', '실을 꿰면 다채로운 무늬가 나오는 공예 비즈·책갈피 장식이 됩니다.']
        },
        {
          id: 'notebook-iron-wax-clean',
          title: '다리미 바닥 탄 자국 제거 시 A4 폐지+소금 문지르기',
          difficulty: '쉬움 · 5분',
          materials: '굵은 소금 1큰술',
          steps: ['신문지나 두꺼운 이면지를 바닥에 깔고 굵은 소금을 한 줌 고르게 펼칩니다.', '스팀 끈 중간 온도 다리미로 소금 위를 10초가량 부드럽게 밀어 줍니다.', '탄 잔여물이 소금과 함께 종이 위로 밀려나 다리미 판이 말끔해집니다.']
        },
        {
          id: 'notebook-book-riser',
          title: '안 보는 두꺼운 하드커버 책 쌓아 모니터·식물 화분 받침대 쓰기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['구버전 전공서적이나 쓰지 않는 두꺼운 도서를 수평 맞추어 2~3권 쌓습니다.', '목 높이에 맞게 책상 위 노트북 거치대나 거실 화분 스탠드로 활용합니다.']
        },
        {
          id: 'notebook-paper-mache-bowl',
          title: '헌 신문·서류 찢어 풀로 겹쳐 만든 단단한 종이죽 소품 바구니',
          difficulty: '어려움 · 40분(건조 별도)',
          materials: '물풀(또는 밀가루 풀), 바깥 틀 그릇, 비닐랩 1장',
          steps: ['기존 그릇 바깥에 랩을 씌우고 찢은 신문·폐서류 조각에 물 탄 풀을 발라 5~6겹 겹쳐 붙입니다.', '이틀 동안 완전히 바짝 말린 뒤 그릇에서 분리해 가장자리를 가위로 다듬습니다.', '가벼우면서도 놀라울 만큼 단단한 열쇠·액세서리 바구니가 완성됩니다.']
        },
        {
          id: 'notebook-calendar-cover',
          title: '두꺼운 지난 벽걸이 달력으로 교과서·공책 겉표지 싸기',
          difficulty: '쉬움 · 10분',
          materials: '가위, 스카치테이프',
          steps: ['튼튼하고 일러스트가 있는 벽걸이 달력을 책 높이보다 위아래 3cm 크게 자릅니다.', '책 겉면을 감싸고 모서리를 삼각 접기로 안쪽 날개에 끼워 고정합니다.', '헌 책 겉표지가 해지는 것을 막고 깔끔한 새 표지로 변신합니다.']
        },
        {
          id: 'notebook-cup-wrap-sleeve',
          title: '두꺼운 공책 표지·서류 두 겹 접어 텀블러·컵 홀더 만들기',
          difficulty: '쉬움 · 5분',
          materials: '가위, 스테이플러 또는 테이프',
          steps: ['두꺼운 노트 겉지나 크라프트 봉투 종이를 폭 6cm 사다리꼴 띠로 오립니다.', '뜨거운 머그컵이나 얼음물 병 둘레에 맞춰 감은 뒤 끝부분을 끼워 고정합니다.', '일회용 종이컵 홀더를 추가로 받지 않고 손 온도를 보호합니다.']
        },
        {
          id: 'notebook-bag-odor-charcoal',
          title: '신문지·잉크 없는 종이로 김치통·밀폐용기 냄새 빼기',
          difficulty: '매우 쉬움 · 3분(방치 하루)',
          materials: '추가 준비물 없음',
          steps: ['김치 냄새가 깊게 배어 안 빠지는 유리·플라스틱 통을 씻어 말립니다.', '마른 신문지나 이면지를 구겨 통 안에 꽉 채우고 뚜껑을 닫아 하루 둡니다.', '종이 섬유질이 냄새 입자를 흡착해 한결 산뜻해집니다.']
        },
        {
          id: 'notebook-spiral-coil',
          title: '버리는 스프링 공책에서 뺀 플라스틱·철제 스프링 케이블 보호 감개',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위(플라스틱 스프링 분리용)',
          steps: ['스프링 노트를 종이류로 배출할 때 반드시 분리해야 하는 플라스틱 코일을 뽑습니다.', '코일 끝을 잘라 자주 꺾이는 노트북·스마트폰 충전선 목 부분에 돌돌 감아 줍니다.', '전선 피복 꺾임 단선을 막아 충전기 수명을 늘려 줍니다.']
        },
        {
          id: 'notebook-knife-wrap',
          title: '두꺼운 잡지·카탈로그 여러 겹으로 날카로운 공구 포장하기',
          difficulty: '매우 쉬움 · 3분',
          materials: '테이프',
          steps: ['깨진 도자기, 다 쓴 면도날, 가위를 버리거나 이사로 옮길 때 활용합니다.', '두껍고 빳빳한 잡지책이나 안내서 여러 겹으로 감싸 테이프로 봉하면 뚫리지 않아 안전합니다.']
        },
        {
          id: 'notebook-book-folder',
          title: '낡은 하드커버 책 겉표지로 태블릿·서류 보관 북케이스',
          difficulty: '보통 · 20분',
          materials: '커터칼, 양면테이프 또는 고무줄 밴드',
          steps: ['내부 페이지가 찢어져 못 보지만 양장 겉표지가 튼튼한 책의 속지만 깔끔히 분리합니다.', '표지 안쪽 척추 부분에 굵은 고무줄 밴드를 달아 서류·영수증을 끼워 보관하는 파일로 씁니다.']
        },
        {
          id: 'notebook-car-floor-mud',
          title: '눈·비 오는 날 차량 발 매트 위에 신문·달력 한 장 덧대기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['비가 많이 오거나 진흙길 산행 후 차에 타기 전 발 매트 위에 헌 신문지 2장을 깝니다.', '물기와 흙을 신문지가 받아 주어 차 매트 세척 횟수와 악취를 크게 줄입니다.']
        },
        {
          id: 'notebook-origami-coasters',
          title: '두꺼운 엽서·달력 종이 엮어 만든 튼튼한 팔각·사각 컵받침',
          difficulty: '보통 · 15분',
          materials: '가위, 딱풀',
          steps: ['지난 엽서나 달력 종이를 12×4cm 띠 6장으로 자르고 각각 3등분 접기 합니다.', '단단해진 종이 띠들을 서로 고리처럼 교차해 끼워 넣으면 풀 없이도 튼튼합니다.', '차나 따뜻한 머그컵 아래에 받쳐 식탁 열기 자국을 막아 줍니다.']
        }
      ]
    },
    {
      id: 'umbrella',
      name: '우산',
      aliases: ['우산', '양산', '접이식우산', '장우산', '비닐우산'],
      lifeCategory: 'stationery',
      category: '문구·종이·생활잡화',
      material: '금속(철·알루미늄) + 방수천·비닐 + 플라스틱 손잡이',
      recycleType: 'special',
      badgeText: '분해 배출 또는 우산 수리·수거함 확인',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '복합재질 품목으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '우산은 철제 살대·플라스틱 손잡이·방수 천(또는 비닐)이 합쳐진 복합재질입니다. 가능하면 살대에서 천·비닐을 가위로 잘라내어 방수 천/오염 비닐은 일반쓰레기(종량제봉투)로, 금속 우산대는 고철류로 나누어 배출하세요. 분해가 어렵거나 뾰족해 위험하면 동 행정복지센터(주민센터)의 ‘폐우산 수거함·수리센터’ 운영 여부나 아파트 대형/고철류 기준을 확인하세요.',
        rinse: '물기를 말린 뒤 처리해야 녹슬거나 다른 재활용품이 젖지 않습니다.',
        parts: '손잡이 끝이나 부러진 우산살은 날카로우므로 고철 배출 시 손이 다치지 않게 묶어서 내놓습니다.',
        isTrash: '방수천·손잡이·부러진 비닐우산 커버는 일반쓰레기 / 분리한 금속 우산대는 고철류',
        caution: '살대가 부러지지 않은 우산이라면 버리기 전에 구청·주민센터 무료/저가 우산 수리 사업을 먼저 확인해 보세요.',
        source: '지자체 폐우산 분리배출 및 재활용 수거 지침'
      },
      reuse: [
        {
          id: 'umbrella-waterproof-pouch',
          title: '방수 우산 천으로 다회용 파우치·젖은 우산 보관집 만들기',
          difficulty: '보통 · 15분',
          materials: '가위, 실과 바늘(또는 방수 테이프)',
          steps: ['살대가 부러진 우산의 날카로운 끝부분에 닿지 않게 조심히 방수 천을 가위로 분리합니다.', '천을 세탁해 말린 뒤 길쭉한 주머니나 반 접은 파우치 크기로 잘라 양옆을 꿰맵니다.', '젖은 우산이나 야외 물품을 넣어도 가방 안이 젖지 않는 방수 파우치가 됩니다.']
        },
        {
          id: 'umbrella-bag-raincover',
          title: '백팩·자전거 안장·바구니 간이 방수 덮개',
          difficulty: '쉬움 · 5분',
          materials: '가위, 얇은 고무줄',
          steps: ['분리한 넓은 우산 원단 테두리를 살짝 접어 고무줄을 끼우거나 모서리에 끈을 달아 줍니다.', '비 오는 날 야외에 세워 둔 자전거 안장이나 바구니 위에 씌워 빗물을 막습니다.']
        },
        {
          id: 'umbrella-frame-drying',
          title: '천만 찢어진 멀쩡한 살대로 집게 달린 미니 양말 건조대',
          difficulty: '보통 · 10분',
          materials: '빨래집게 6~8개, 케이블타이 또는 마끈',
          steps: ['뼈대가 휘어지지 않고 천만 찢어진 튼튼한 우산에서 방수 천을 제거합니다.', '우산 살대 끝 고리에 빨래집게 여러 개를 매달아 줍니다.', '우산 손잡이를 빨래봉에 거꾸로 걸면 양말과 손수건을 말리기 좋은 회전 건조대가 됩니다.']
        },
        {
          id: 'umbrella-local-repair',
          title: '구·주민센터 우산 수리·공유우산 센터에 고장 난 우산 맡기기',
          difficulty: '쉬움 · 10분',
          materials: '추가 준비물 없음',
          steps: ['살대 한두 군데만 꺾였거나 연결 핀만 빠진 우산은 버리지 않고 모아 둡니다.', '거주지 구청·동 행정복지센터에서 운영하는 무료 우산 수리일정이나 폐우산 수집함을 확인해 맡깁니다.']
        },
        {
          id: 'umbrella-apron-craft',
          title: '방수 우산 천으로 베란다 원예·김장·세차 방수 앞치마 만들기',
          difficulty: '보통 · 15분',
          materials: '가위, 긴 끈(또는 헌 옷 띠)',
          steps: ['장우산에서 떼어낸 넓은 삼각 원단 두 장을 이어 붙여 가슴~무릎 길이 앞치마 모양으로 다듬습니다.', '목걸이 끈과 허리끈을 달아 두면 물이나 흙탕물이 튀는 베란다·원예 작업 시 옷을 지켜 줍니다.']
        },
        {
          id: 'umbrella-clear-cover',
          title: '투명 비닐우산 떼어낸 시트로 베란다 화분·메모판 방수 덮개',
          difficulty: '쉬움 · 5분',
          materials: '가위, 스카치테이프',
          steps: ['부러진 투명 비닐우산에서 깨끗하고 찢어지지 않은 비닐 면을 도려냅니다.', '베란다 실외 화분의 야외 임시 빗물 가리개나 작업대 방수 시트로 씌워 활용합니다.']
        },
        {
          id: 'umbrella-pole-tomato',
          title: '가운데 튼튼한 우산 기둥 막대로 텃밭·화분 식물 지지대',
          difficulty: '쉬움 · 5분',
          materials: '펜치(날카로운 살대 분리용)',
          steps: ['우산 살대와 손잡이 부속을 조심히 분리하고 곧고 튼튼한 금속/FRP 중심봉만 남깁니다.', '날카로운 끝은 테이프로 감싼 뒤 방울토마토나 덩굴식물 화분 흙에 깊게 꽂아 지주대로 씁니다.']
        },
        {
          id: 'umbrella-strap-cord-wrap',
          title: '고장 난 우산의 찍찍이(벨크로) 묶음 띠 떼어 전선 정리 타이 쓰기',
          difficulty: '매우 쉬움 · 2분',
          materials: '가위',
          steps: ['우산을 접을 때 감는 단추·찍찍이 끈 부분만 가위로 깔끔하게 잘라냅니다.', '가전제품의 긴 전원선이나 멀티탭 전선을 돌돌 말아 묶는 튼튼한 케이블 타이로 재사용합니다.']
        },
        {
          id: 'umbrella-picnic-mat',
          title: '찢어지지 않은 큰 우산 천 펼쳐 야외 잔디 습기 막이 1인 방석 쓰기',
          difficulty: '매우 쉬움 · 3분',
          materials: '가위',
          steps: ['장우산 천을 통째로 분리해 세탁·건조한 뒤 작게 접어 배낭 포켓에 넣고 다닙니다.', '등산이나 공원에서 벤치가 젖어 있거나 흙바닥에 잠깐 앉아야 할 때 깔개로 씁니다.']
        },
        {
          id: 'umbrella-handle-hook',
          title: 'J자형 튼튼한 장우산 손잡이 떼어 문·책상 옆 가방 걸이 쓰기',
          difficulty: '쉬움 · 5분',
          materials: '케이블타이(또는 굵은 끈)',
          steps: ['망가진 우산에서 매끈하고 튼튼한 J자 나무·플라스틱 손잡이만 분리합니다.', '선반 봉이나 테이블 가장자리에 끈으로 고정해 헤드셋이나 에코백을 거는 후크로 씁니다.']
        }
      ]
    },
    {
      id: 'charger-cable',
      name: '충전기·케이블·어댑터',
      aliases: ['충전기', '핸드폰충전기', '스마트폰충전기', '노트북충전기', '어댑터', '케이블', 'USB케이블', '멀티탭', '이어폰'],
      lifeCategory: 'electronics',
      category: '소형 전자제품·부속품',
      material: '구리선·기판·합성수지 피복 (소형 폐가전)',
      recycleType: 'special',
      badgeText: '소형 폐가전 수거함 배출 (일반쓰레기 금지)',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '소형 전자 부속품으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '충전기·전원 어댑터·USB 케이블·유선 이어폰·멀티탭은 일반 플라스틱류나 종량제봉투에 버리면 안 되는 소형 폐가전·전자폐기물입니다. 거주 중인 아파트의 ‘소형 폐가전 전용수거함’, 동 행정복지센터(주민센터), 대형마트·전자제품 매장 수거함에 배출하세요.',
        rinse: '세척할 필요는 없으며 전선이 엉키지 않게 가볍게 감아 모읍니다.',
        parts: '무선 충전기나 블루투스 이어폰처럼 내부에 리튬 배터리가 들어 있는 부속은 절대 분해하거나 구부리지 말고, 지역의 폐건전지·소형 폐가전 배출 기준을 확인해 안전하게 넣으세요.',
        isTrash: '소형 폐가전 전용수거함 또는 주민센터·지정 수거함 (일반쓰레기·플라스틱류 배출 금지)',
        caution: '단지나 지역마다 소형 폐가전 수거함 위치와 수거 방식(주민센터 반납 vs 5개 이상 무상 방문수거 1599-0903)이 다르니 거주지 배출 안내를 확인하세요.',
        source: '환경부 소형 폐가전 분리배출 지침 및 E-순환거버넌스'
      },
      reuse: [
        {
          id: 'charger-backup-kit',
          title: '정상 작동하는 여분 케이블·어댑터는 외출·사무실 예비선 지정',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음 (피복 벗겨짐·단선 없는 정상 제품만)',
          steps: ['새 기기 구매 후 남았지만 멀쩡히 작동하는 케이블과 정품 어댑터만 골라 냅니다.', '여행용 파우치나 직장 책상 전용으로 비치해 두어 급할 때 일회용/저가 충전기를 새로 사지 않게 합니다.']
        },
        {
          id: 'charger-cable-tag',
          title: '서랍 속 충전기마다 용도 라벨링해 중복 구매 막기',
          difficulty: '매우 쉬움 · 3분',
          materials: '마스킹 테이프, 펜',
          steps: ['집 안 서랍에 쌓인 충전 선들을 꺼내 단자(USB-C, 5핀, 8핀 등)와 지원 전력을 확인합니다.', '플러그 가까운 선에 테이프로 기기 이름을 적어 두어 찾지 못해 다시 구매하는 낭비를 막습니다.']
        },
        {
          id: 'charger-share-family',
          title: '표준 규격 정상 어댑터는 필요한 가족·이웃에게 나누기',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['최근 전자기기는 충전 어댑터가 미포함된 채 출시되는 경우가 많습니다.', '작동 상태가 양호하고 발열 이상이 없는 여분 정품 어댑터는 필요한 주변인에게 전달합니다.']
        },
        {
          id: 'charger-ewaste-bundle',
          title: '단선·피복 손상 케이블은 사용 중지 후 전용 폐가전함 모아 배출',
          difficulty: '쉬움 · 3분',
          materials: '작은 보관 상자',
          steps: ['피복이 벗겨지거나 접촉 불량으로 뜨거워지는 케이블·어댑터는 화재 위험이 있으므로 절대 잘라 개조하거나 억지로 쓰지 마세요.', '작은 상자에 모았다가 아파트 소형 폐가전 수거함이나 주민센터 수거함에 안전하게 넣습니다.']
        },
        {
          id: 'charger-spring-protect',
          title: '작동하는 선 목 부분 보강해 단선 수명 늘리기',
          difficulty: '매우 쉬움 · 2분',
          materials: '다 쓴 볼펜 스프링(또는 마스킹 테이프)',
          steps: ['단선이 가장 잘 생기는 USB 단자 바로 뒤 꺾임 부위에 다 쓴 볼펜 속 스프링을 돌돌 끼웁니다.', '가방 속에서 선이 예각으로 꺾이는 것을 막아 기존 충전기를 훨씬 오래 사용할 수 있습니다.']
        },
        {
          id: 'charger-otg-reuse',
          title: '구형 소형 기기·비상용 보조배터리 충전 전용선으로 남기기',
          difficulty: '매우 쉬움 · 1분',
          materials: '추가 준비물 없음',
          steps: ['스마트폰 교체로 쓰임이 줄어든 5핀·구형 USB 선도 한두 개만 남겨 둡니다.', '탁상용 미니 선풍기, 휴대용 랜턴, 구형 보조배터리 충전 시 전용으로 계속 씁니다.']
        }
      ]
    },
    {
      id: 'small-appliance',
      name: '소형 가전제품',
      aliases: ['드라이기', '헤어드라이어', '선풍기', '손선풍기', '전기포트', '커피포트', '토스터', '다리미', '마우스', '키보드', '리모컨'],
      lifeCategory: 'electronics',
      category: '소형 전자제품·부속품',
      material: '기판·모터·금속·난연 플라스틱 (소형 폐가전)',
      recycleType: 'special',
      badgeText: '소형 폐가전 수거함·5개 이상 무상 방문수거',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '품목·규격 다양성으로 탄소 절감량 산정 제외',
      co2Source: null,
      recycling: {
        method: '드라이기·선풍기·전기포트·토스터·키보드 등 높이 1m 미만 소형 가전제품은 일반 플라스틱으로 버리지 마세요. ① 아파트 ‘소형 폐가전 전용수거함’ 또는 동 주민센터 수거함에 배출하거나, ② 배출할 소형 가전이 5개 이상 모이면 ‘폐가전 무상방문수거(1599-0903)’를 신청할 수 있습니다. ③ 5개 미만이고 전용함도 없다면 지자체 대형폐기물 스티커 기준을 확인하세요.',
        rinse: '전기포트·가습기 내부 물기와 먼지를 비우고 건조한 상태로 배출합니다.',
        parts: '손선풍기·무선 청소기·리모컨 등 배터리가 분리되는 제품은 건전지·리튬배터리를 분리해 폐건전지 수거함에 따로 넣고, 분리되지 않는 내장 배터리는 억지로 분해하지 마세요.',
        isTrash: '소형 폐가전 수거함·무상 방문수거(5개 이상) 또는 지자체 대형폐기물 기준 확인',
        caution: '지자체와 아파트 단지별로 1~4개 소형 가전의 수거함 비치 여부나 대형폐기물 수수료 면제 기준이 다르므로 관리사무소·구청 안내를 확인하세요.',
        source: 'E-순환거버넌스 폐가전 무상방문수거 기준 및 환경부 안내'
      },
      reuse: [
        {
          id: 'appliance-repair-part',
          title: '먼지망 청소·간단한 소모품 점검으로 수명 연장하기',
          difficulty: '보통 · 10분',
          materials: '마른 붓 또는 헌 칫솔 (전원 코드 반드시 뽑고 진행)',
          steps: ['드라이기 흡입구 먼지망이나 선풍기 날개 망에 낀 먼지로 발열·소음이 날 때는 전원 코드를 뽑습니다.', '마른 솔로 흡입구 먼지를 털어 내고 제조사 AS 센터에서 소모품(필터, 믹서기 칼날 고무패킹) 교체 가능 여부를 먼저 확인합니다.']
        },
        {
          id: 'appliance-detach-accessories',
          title: '멀쩡한 거치대·노즐 등 무전원 부속품만 예비 부품 보관',
          difficulty: '매우 쉬움 · 2분',
          materials: '추가 준비물 없음',
          steps: ['고장 난 드라이기의 탈부착 집중 노즐, 손선풍기 실리콘 거치대, 전기포트 받침이 아닌 순수 거치 부품을 확인합니다.', '전기가 통하지 않는 호환 플라스틱 부속품만 추려 동일 기기 여분으로 보관합니다(내부 전기 부품 분해 절대 금지).']
        },
        {
          id: 'appliance-reuse-center',
          title: '멀쩡히 작동하는 소형가전은 재활용센터·나눔 장터에 양도하기',
          difficulty: '쉬움 · 10분',
          materials: '마른 행주',
          steps: ['고장이 아니라 더 큰 모델로 바꾸면서 남은 커피포트, 토스터, 키보드는 겉면을 깨끗이 닦습니다.', '정상 작동 여부와 연식을 함께 적어 지역 나눔이나 재활용센터에 전달해 제품 수명을 이어 줍니다.']
        },
        {
          id: 'appliance-collect-5',
          title: '고장 소형 폐가전 5개 모았다가 무상 방문수거(1599-0903) 예약하기',
          difficulty: '쉬움 · 5분',
          materials: '보관용 종이상자',
          steps: ['작동 불량 가전을 억지로 분해하거나 수리하려 하면 감전·화재 위험이 있습니다.', '창고 한쪽 상자에 고장 난 소형가전(충전기, 드라이기, 키보드 등)을 모아 두었다가 5개 이상이 되면 무상 방문수거를 신청합니다.']
        },
        {
          id: 'appliance-dry-storage',
          title: '계절 가전(선풍기·가습기) 보관 전 물기·먼지 제거로 고장 예방',
          difficulty: '쉬움 · 10분',
          materials: '마른 천',
          steps: ['계절이 끝나 넣어 두기 전 가습기 물통 물기를 완전히 말리고 선풍기 날개 먼지를 닦아 둡니다.', '다음 해 다시 꺼냈을 때 곰팡이나 모터 부식으로 버려야 하는 일을 막아 오래 씁니다.']
        },
        {
          id: 'appliance-glass-pitcher',
          title: '고장 난 유리 믹서기 용기·커피메이커 서버 유리 주전자 분리 활용',
          difficulty: '매우 쉬움 · 3분',
          materials: '주방세제',
          steps: ['모터 본체가 고장 난 믹서기나 커피메이커에서도 칼날·열선과 분리되는 순수 유리 주전자 몸통이 멀쩡할 때가 있습니다.', '날카로운 칼날 부속을 완전히 제거할 수 있는 구조라면 깨끗이 씻어 화분 물조리개나 꽃병으로 다시 씁니다.']
        }
      ]
    },
    {
      id: 'lightbulb',
      name: '전구·형광등',
      aliases: ['전구', '형광등', 'LED전구', '백열전구', '할로겐전구', '스탠드전구', '삼파장전구'],
      lifeCategory: 'electronics',
      category: '소형 전자제품·부속품',
      material: '유리·금속 소켓·수은(형광등) / LED 기판',
      recycleType: 'special',
      badgeText: '종류 구분 필수 (폐형광등함 vs 불연성)',
      popular: false,
      confusing: false,
      co2PerUnit: null,
      unitWeightDesc: '안전·종류 구분 품목으로 산정 제외',
      co2Source: null,
      recycling: {
        method: '먼저 어떤 전구인지 확인하세요. ① 깨지지 않은 형광등(긴 막대·원형·삼파장)은 수은이 들어 있어 반드시 아파트·주민센터의 ‘폐형광등 전용수거함’에 넣어야 합니다. ② 일반 백열전구·할로겐전구·깨진 형광등은 전용함 대상이 아니므로 신문지 등으로 안전하게 감싸 ‘불연성 폐기물(마대) 또는 종량제봉투’에 배출하세요. ③ LED 전구는 지자체마다 LED 전용 수거함을 운영하거나 불연성/종량제 배출로 기준이 다르므로 거주지 안내를 확인하세요.',
        rinse: '물기가 닿거나 깨지지 않도록 마른 상태로 취급하고, 형광등이 깨졌다면 실내를 즉시 환기한 뒤 유리 조각을 치우세요.',
        parts: '포장 종이 상자는 종이류로 따로 배출하고, 수거함에 넣을 때도 상자나 완충 포장재를 제거한 전구 본체만 넣습니다.',
        isTrash: '폐형광등(미파손)은 전용수거함 / 백열·할로겐·파손된 전구는 신문지 포장 후 불연성 마대·일반쓰레기(지자체 LED 기준 확인)',
        caution: '전구나 형광등을 일반 유리병 수거함에 넣으면 유해 물질과 다른 유리 성분이 섞여 재활용이 불가능해집니다.',
        source: '환경부 폐형광등 분리배출 가이드 및 지자체 불연성 폐기물 기준'
      },
      reuse: [],
      notRecommendedReason: '전구와 형광등은 유리 파손에 의한 베임 위험과 수은(형광등) 유해 물질 노출 위험이 있으므로 분해하거나 공예·소품으로 개조해 재사용하지 않는 것이 안전합니다.'
    }
  ];

  // =====================================================================
  // [생활 분류 및 생활용어 검색 사전]
  // =====================================================================
  const LIFE_CATEGORIES = [
    {
      key: 'textile',
      label: '의류·생활섬유',
      desc: '옷, 수건, 이불, 베개, 신발·가방',
      searchWords: ['의류', '생활섬유', '섬유', '섬유류', '옷', '천', '직물']
    },
    {
      key: 'kitchen-bath',
      label: '주방·욕실용품',
      desc: '프라이팬, 냄비, 고무장갑, 칫솔, 그릇, 화장품·치약 용기',
      searchWords: ['주방', '주방용품', '욕실', '욕실용품', '조리도구', '그릇', '세면용품']
    },
    {
      key: 'stationery',
      label: '문구·종이·생활잡화',
      desc: '볼펜, 공책, 책, 영수증, 우산',
      searchWords: ['문구', '문구류', '학용품', '사무용품', '생활잡화', '잡화']
    },
    {
      key: 'electronics',
      label: '소형 전자제품·부속품',
      desc: '충전기, 케이블, 소형가전, 건전지, 전구·형광등',
      searchWords: ['전자제품', '소형전자제품', '가전', '가전제품', '소형가전', '전자부속품', '부속품']
    },
    {
      key: 'packaging',
      label: '포장재·일회용품',
      desc: '페트병, 유리병, 캔, 배달용기, 상자, 비닐, 아이스팩 등',
      searchWords: ['포장재', '일회용품', '일회용', '배달용기', '재활용품']
    }
  ];

  const ITEM_LIFE_CATEGORY_MAP = {
    'pet-clear': 'packaging',
    'glass-bottle': 'packaging',
    'aluminum-can': 'packaging',
    'plastic-container': 'packaging',
    'cardboard-box': 'packaging',
    'milk-carton': 'packaging',
    'old-clothes': 'textile',
    'styrofoam': 'packaging',
    'receipt': 'stationery',
    'toothbrush': 'kitchen-bath',
    'ceramics-broken-glass': 'kitchen-bath',
    'paper-cup': 'packaging',
    'ice-pack': 'packaging',
    'plastic-bag': 'packaging',
    'battery': 'electronics',
    'food-bones': 'kitchen-bath',
    'butane-spray': 'packaging',
    'composite-tube': 'packaging',
    'paper-container': 'packaging',
    'lid': 'packaging'
  };

  const SEARCH_CONFIG = {
    // 같은 물건을 뜻하는 생활 별칭 묶음 (띄어쓰기는 검색 시 자동 무시)
    aliasGroups: [
      { itemId: 'aluminum-can', words: ['콜라캔', '맥주캔', '사이다캔', '음료캔', '음료수캔', '캔음료', '참치캔', '스팸캔'] },
      { itemId: 'plastic-container', words: ['반찬통', '밀폐용기', '배달플라스틱용기', '플라스틱용기'] },
      { itemId: 'plastic-bag', words: ['뽁뽁이', '뾱뾱이', '에어캡', '비닐팩', '검정비닐', '속비닐'] },
      { itemId: 'cardboard-box', words: ['택배상자', '종이상자', '택배박스', '종이박스'] },
      { itemId: 'pet-clear', words: ['생수페트병', '생수통', '투명페트', '페트'] },
      { itemId: 'milk-carton', words: ['우유곽', '두유곽', '주스팩'] },
      { itemId: 'ice-pack', words: ['보냉제', '냉매팩'] },
      { itemId: 'ceramics-broken-glass', words: ['깨진접시', '깨진컵', '사기그릇', '도자기그릇', '머그컵'] },
      { itemId: 'towel', words: ['수건', '타월', '타올', '페이스타월', '목욕타월', '스포츠타월'] },
      { itemId: 'charger-cable', words: ['충전기', '핸드폰충전기', '고속충전기', 'C타입케이블', '아이폰충전기', '전원어댑터', 'USB선'] },
      { itemId: 'small-appliance', words: ['드라이기', '헤어드라이기', '선풍기', '전기주전자', '토스터기', '무선마우스'] },
      { itemId: 'lightbulb', words: ['전구', '형광등', 'LED전구', '삼파장', '백열등'] },
      { itemId: 'pen-stationery', words: ['볼펜', '삼색볼펜', '형광펜', '매직펜', '네임펜', '샤프심통'] },
      { itemId: 'notebook-paper', words: ['공책', '연습장', '스프링노트', '헌책', '서류뭉치'] },
      { itemId: 'frying-pan', words: ['프라이팬', '후라이팬', '양은냄비', '스텐냄비', '계란말이팬'] },
      { itemId: 'rubber-gloves', words: ['고무장갑', '주방고무장갑', '실리콘주걱', '실리콘뚜껑'] }
    ],
    // '~통'으로 끝나지만 음식 용기로 오해하면 안 되는 단어 목록
    nonFoodTongWords: [
      '쓰레기통', '휴지통', '분리수거통', '재활용통', '우체통', '공구통',
      '빨래통', '저금통', '연필통', '필통', '장난감통', '서류통', '물통', '쓰레기봉투통',
      '선풍기통', '화장품통', '로션통', '샴푸통', '세제통'
    ],
    // 재질 모르는 검색어에서 보여줄 기본 물건 선택 버튼 (생활 분류용으로 확장)
    directCategoryButtons: LIFE_CATEGORIES
  };

  // Material fallback guides for custom user-edited items
  const MATERIAL_GUIDES = {
    '무색 PET': ITEMS_DB[0],
    '유리': ITEMS_DB[1],
    '알루미늄/철': ITEMS_DB[2],
    '플라스틱(PP/PE/PS)': ITEMS_DB[3],
    '종이/골판지': ITEMS_DB[4],
    '종이팩': ITEMS_DB[5],
    '의류/섬유': ITEMS_DB[6],
    '스티로폼': ITEMS_DB[7],
    '비닐류': ITEMS_DB[13],
    '일반쓰레기': ITEMS_DB[8]
  };

  const DAILY_MISSIONS = [
    {
      id: 'mission-tumbler',
      theme: 'reusable',
      themeLabel: '다회용품',
      title: '텀블러에 음료 받기',
      desc: '카페나 외출 시 일회용 컵 대신 개인 텀블러에 음료를 받아보세요.',
      tip: '가방에 가벼운 텀블러를 미리 챙겨 두면 일회용 컵과 빨대 사용을 자연스럽게 줄일 수 있어요.',
      emoji: '🥤',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-tape',
      theme: 'sorting',
      themeLabel: '분리배출',
      title: '택배 상자에서 테이프 떼기',
      desc: '종이상자를 배출하기 전에 비닐 테이프와 송장 스티커를 말끔히 제거해요.',
      tip: '테이프와 철제 심을 떼어내고 상자를 납작하게 펼쳐 묶어 배출하면 종이 재활용률이 높아집니다.',
      emoji: '📦',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-jar-reuse',
      theme: 'reuse',
      themeLabel: '재사용·수리',
      title: '유리병 씻어 소품함으로 활용하기',
      desc: '다 쓴 잼·소스 유리병을 씻어 말린 뒤 작은 소품이나 문구 보관함으로 써보세요.',
      tip: '따뜻한 물로 라벨을 불려 떼어내면 책상 위 클립·머리끈·펜 정리함으로 깔끔하게 변신합니다.',
      emoji: '🫙',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-leftover',
      theme: 'food',
      themeLabel: '음식물 낭비 줄이기',
      title: '남은 식재료 한 가지 먼저 사용하기',
      desc: '냉장고 안쪽에 남은 자투리 채소나 식재료를 오늘 식사에 먼저 활용해요.',
      tip: '새로운 장을 보기 전에 냉장고 야채칸을 먼저 확인하면 버려지는 음식물 쓰레기를 줄일 수 있어요.',
      emoji: '🥗',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-unplug',
      theme: 'energy',
      themeLabel: '에너지 절약',
      title: '사용하지 않는 멀티탭 전원 끄기',
      desc: '외출하거나 잠들기 전 대기전력이 흐르는 멀티탭 스위치를 꺼보세요.',
      tip: '컴퓨터·셋톱박스·충전기처럼 자주 쓰지 않는 기기는 개별 스위치가 있는 멀티탭으로 관리하면 편리해요.',
      emoji: '🔌',
      sdg: 'SDG 13.3'
    },
    {
      id: 'mission-cutlery',
      theme: 'reusable',
      themeLabel: '다회용품',
      title: '포장 음식을 먹을 때 개인 식기 사용하기',
      desc: '배달·포장 주문 시 일회용 수저를 거절하고 집이나 개인 식기를 사용해요.',
      tip: '주문 요청사항에서 "일회용 수저·포크 안 주셔도 돼요" 옵션을 선택해 보세요.',
      emoji: '🍴',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-pet-label',
      theme: 'sorting',
      themeLabel: '분리배출',
      title: '페트병 비닐 라벨 떼어내기',
      desc: '투명 페트병을 버리기 전 겉면 비닐 라벨을 절취선을 따라 분리해 배출해요.',
      tip: '병은 물로 가볍게 헹구어 찌그러뜨린 뒤 뚜껑을 닫아 투명페트병 전용 수거함에 넣어주세요.',
      emoji: '🧴',
      sdg: 'SDG 14.1'
    },
    {
      id: 'mission-cloth-rag',
      theme: 'reuse',
      themeLabel: '재사용·수리',
      title: '안 입는 면 티셔츠 청소용 천으로 쓰기',
      desc: '낡아서 못 입는 면 티셔츠를 잘라 일회용 물티슈 대신 청소 걸레로 써보세요.',
      tip: '손바닥 크기로 여러 장 잘라 상자에 모아 두면 주방 기름때나 창틀을 닦을 때 아주 유용해요.',
      emoji: '👕',
      sdg: 'SDG 15.5'
    },
    {
      id: 'mission-portion',
      theme: 'food',
      themeLabel: '음식물 낭비 줄이기',
      title: '먹을 만큼만 음식 덜어 남기지 않기',
      desc: '식사할 때 처음부터 먹을 수 있는 양만큼만 덜어 잔반을 줄여요.',
      tip: '국이나 반찬을 작은 접시에 알맞게 덜어 먹으면 음식물 쓰레기와 설거지 부담이 함께 줄어듭니다.',
      emoji: '🍚',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-stairs',
      theme: 'energy',
      themeLabel: '에너지 절약',
      title: '가까운 층 이동할 때 계단 이용하기',
      desc: '2~3층 정도의 짧은 이동은 엘리베이터 대신 계단을 걸어 올라가 보세요.',
      tip: '전력 소비를 줄이는 동시에 가벼운 일상 건강 습관까지 함께 챙길 수 있어요.',
      emoji: '🪜',
      sdg: 'SDG 13.3'
    },
    {
      id: 'mission-bag',
      theme: 'reusable',
      themeLabel: '다회용품',
      title: '장을 볼 때 장바구니 사용하기',
      desc: '마트·편의점에 갈 때 비닐봉투 대신 접이식 장바구니나 에코백을 챙겨요.',
      tip: '현관문 손잡이나 가방 한쪽에 작은 에코백을 항상 넣어두면 깜빡하지 않고 꺼내 쓸 수 있어요.',
      emoji: '🛍️',
      sdg: 'SDG 14.1'
    },
    {
      id: 'mission-rinse',
      theme: 'sorting',
      themeLabel: '분리배출',
      title: '플라스틱 용기 물로 헹구어 비우기',
      desc: '음료나 음식이 담겼던 용기를 물로 깨끗이 헹궈 재활용 품질을 높여요.',
      tip: '설거지할 때 나온 헹굼물이나 소량의 물로 씻어 말리면 선별장에서 재활용될 가능성이 커집니다.',
      emoji: '💧',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-repair',
      theme: 'reuse',
      themeLabel: '재사용·수리',
      title: '헐거워진 단추나 소품 고쳐서 더 쓰기',
      desc: '작은 고장으로 방치했던 물건이나 헐거워진 단추를 손봐 오래 사용해 보세요.',
      tip: '새 제품을 사기 전에 수선·세척으로 수명을 연장하는 것도 훌륭한 자원순환 실천입니다.',
      emoji: '🪡',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-fridge',
      theme: 'food',
      themeLabel: '음식물 낭비 줄이기',
      title: '냉장고 유통기한 임박 식품 확인하기',
      desc: '소비기한·유통기한이 가까운 식품을 냉장고 앞쪽에 배치해 먼저 소비해요.',
      tip: '눈에 잘 보이는 칸에 ‘먼저 먹기’ 구역을 만들어 두면 깜빡하고 버리는 일을 줄일 수 있어요.',
      emoji: '🧊',
      sdg: 'SDG 12.5'
    },
    {
      id: 'mission-light',
      theme: 'energy',
      themeLabel: '에너지 절약',
      title: '빈 방 조명 소등하고 자연광 활용하기',
      desc: '낮에는 커튼을 열어 햇빛을 활용하고, 사람이 없는 공간의 조명을 바로 꺼요.',
      tip: '방을 나올 때 스위치를 확인하는 짧은 습관이 불필요한 전기 낭비를 막아줍니다.',
      emoji: '☀️',
      sdg: 'SDG 13.3'
    }
  ];

  const PINE_STAGES = [
    { name: '씨앗', emoji: '🌰', minCo2: 0, nextCo2: 0.10, desc: '작은 씨앗이 싹을 틔울 준비를 하고 있어요. 산정 가능 3개 품목의 분리배출 실천을 기록해 보세요!' },
    { name: '새싹', emoji: '🌱', minCo2: 0.10, nextCo2: 0.50, desc: '연두빛 새싹이 흙을 뚫고 올라왔어요! 꾸준한 분리배출이 큰 힘을 보태고 있어요.' },
    { name: '어린나무', emoji: '🌿', minCo2: 0.50, nextCo2: 1.50, desc: '줄기가 단단해진 어린나무가 되었어요. 올바른 자원순환 습관이 자리 잡고 있어요.' },
    { name: '성장한 나무', emoji: '🌳', minCo2: 1.50, nextCo2: 3.50, desc: '가지가 풍성하게 뻗은 건강한 나무로 자랐어요! 조금만 더 모으면 울창한 소나무가 됩니다.' },
    { name: '울창한 소나무', emoji: '🌲', minCo2: 3.50, nextCo2: null, desc: '사계절 푸른 울창한 소나무가 완성되었어요! 지속적인 실천으로 지구를 함께 지켜요.' }
  ];

  const CONTRIBUTION_THEMES = [
    {
      type: 'earth',
      title: '지구가 환하게 웃고 있어요!',
      sdgBadge: 'SDG 12 책임감 있는 소비와 생산',
      message: '당신의 정성스러운 분리배출·재사용 선택이 불필요한 쓰레기를 줄이고 자원순환의 선순환을 이어줍니다.'
    },
    {
      type: 'polarbear',
      title: '맑은 겨울 하늘과 흰 눈을 생각하며',
      sdgBadge: 'SDG 13 기후변화 대응 연계',
      message: '자원을 아끼고 다시 쓰는 작은 습관은 에너지 소비를 줄이고 지구 온난화에 맞서는 소중한 인식의 출발점입니다.'
    },
    {
      type: 'turtle',
      title: '푸른 바다의 소중함을 기억해요',
      sdgBadge: 'SDG 14 해양생태계 보전 연계',
      message: '올바르게 분리된 플라스틱과 유리 자원은 무분별하게 버려지는 폐기물을 줄여 깨끗한 바다를 지키는 마음과 맞닿아 있습니다.'
    },
    {
      type: 'penguin',
      title: '함께 지키는 건강한 지구 생태계',
      sdgBadge: 'SDG 13 · SDG 14 연계',
      message: '오늘의 실천은 내일의 변화를 만드는 작은 발걸음입니다. 꾸준한 참여가 더 건강한 지구를 향한 응원이 됩니다.'
    },
    {
      type: 'koala',
      title: '푸른 숲의 가치를 함께 지켜요',
      sdgBadge: 'SDG 15 육상생태계 보전 연계',
      message: '종이와 자원을 아끼고 물건을 오래 사용하는 선택은 숲과 자연 자원을 소중히 여기는 마음에서 시작됩니다.'
    },
    {
      type: 'tree',
      title: '초록발자국이 한 걸음 더 자랐어요',
      sdgBadge: 'SDG 12.5 폐기물 감축 실천',
      message: '버리기 전 한 번 더 확인하고 실천하는 습관이 모여 더 푸르고 지속 가능한 일상을 만들어 갑니다.'
    }
  ];

  /* =========================================================
   * 3. STATE & STORAGE MANAGEMENT (LocalStorage Only)
   * ========================================================= */
  const STORAGE_KEY = 'green_footprint_records_v1';
  const FAVORITES_KEY = 'gf_favorites_v1';
  const MISSION_STATE_KEY = 'gf_mission_state_v1';
  const REUSE_ROTATION_KEY = 'gf_reuse_rotation_v1';
  const ACTIVE_EXPLORE_KEY = 'gf_active_explore_v1';
  const POPUP_INDEX_KEY = 'green_footprint_popup_idx_v1';

  const state = {
    currentView: 'home',
    exploreMode: 'recycle', // 'recycle' | 'reuse'
    recordsFilter: 'all',
    currentItem: null,
    currentReusePair: [],
    quantity: 1,
    weightG: null,
    records: [],
    favorites: [],
    missionState: null,
    reuseRotation: {},
    animateLapStamp: null,
    lastCompleteAt: 0,
    lastCompleteKey: ''
  };

  function getTodayStr(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildShuffledMissionDeck(prevMissionId = null, prevTheme = null) {
    for (let attempt = 0; attempt < 25; attempt++) {
      const pool = shuffleArray(DAILY_MISSIONS);
      const deck = [];
      let lastTheme = prevTheme;

      while (pool.length > 0) {
        const isFirst = deck.length === 0;
        let candidates = pool.filter((m) => {
          if (isFirst && prevMissionId && m.id === prevMissionId) return false;
          if (lastTheme && m.theme === lastTheme) return false;
          return true;
        });
        if (candidates.length === 0) {
          candidates = pool.filter((m) => !(isFirst && prevMissionId && m.id === prevMissionId));
        }
        if (candidates.length === 0) candidates = pool;
        const chosen = candidates[0];
        deck.push(chosen.id);
        pool.splice(pool.indexOf(chosen), 1);
        lastTheme = chosen.theme;
      }

      if (deck.length > 0 && deck[0] !== prevMissionId) {
        return deck;
      }
    }
    const fallback = shuffleArray(DAILY_MISSIONS.map((m) => m.id));
    if (prevMissionId && fallback[0] === prevMissionId && fallback.length > 1) {
      [fallback[0], fallback[1]] = [fallback[1], fallback[0]];
    }
    return fallback;
  }

  function getMissionById(id) {
    return DAILY_MISSIONS.find((m) => m.id === id) || DAILY_MISSIONS[0];
  }

  function saveMissionState() {
    try {
      localStorage.setItem(MISSION_STATE_KEY, JSON.stringify(state.missionState));
    } catch (e) {
      console.error('미션 상태 저장 실패:', e);
    }
  }

  function ensureMissionState() {
    const today = getTodayStr();
    if (!state.missionState || !state.missionState.currentMissionId || !getMissionById(state.missionState.currentMissionId)) {
      const deck = buildShuffledMissionDeck(null, null);
      const firstId = deck.shift();
      state.missionState = {
        currentDate: today,
        currentMissionId: firstId,
        lastCompletedMissionId: null,
        queue: deck
      };
      saveMissionState();
      return state.missionState;
    }

    // Date rolled over -> advance to a new mission guaranteed not to match previous
    if (state.missionState.currentDate !== today) {
      const prevMission = getMissionById(state.missionState.currentMissionId);
      let queue = Array.isArray(state.missionState.queue)
        ? state.missionState.queue.filter((id) => DAILY_MISSIONS.some((m) => m.id === id))
        : [];
      if (queue.length === 0) {
        queue = buildShuffledMissionDeck(prevMission.id, prevMission.theme);
      }
      let nextId = queue.shift();
      if (nextId === prevMission.id && queue.length > 0) {
        queue.push(nextId);
        nextId = queue.shift();
      }
      state.missionState.currentDate = today;
      state.missionState.currentMissionId = nextId;
      state.missionState.queue = queue;
      saveMissionState();
    }
    return state.missionState;
  }

  function getCurrentMission() {
    ensureMissionState();
    return getMissionById(state.missionState.currentMissionId);
  }

  function advanceMissionAfterComplete(completedMission) {
    ensureMissionState();
    let queue = Array.isArray(state.missionState.queue)
      ? state.missionState.queue.filter((id) => DAILY_MISSIONS.some((m) => m.id === id))
      : [];
    if (queue.length === 0) {
      queue = buildShuffledMissionDeck(completedMission.id, completedMission.theme);
    }
    let nextId = queue.shift();
    if (nextId === completedMission.id) {
      if (queue.length > 0) {
        queue.push(nextId);
        nextId = queue.shift();
      } else {
        const fresh = buildShuffledMissionDeck(completedMission.id, completedMission.theme);
        nextId = fresh.shift();
        queue = fresh;
      }
    }
    state.missionState = {
      currentDate: getTodayStr(),
      currentMissionId: nextId,
      lastCompletedMissionId: completedMission.id,
      queue
    };
    saveMissionState();
  }

  function loadAllStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state.records = raw ? (JSON.parse(raw) || []) : [];
      if (!Array.isArray(state.records)) state.records = [];
    } catch (e) {
      state.records = [];
    }

    try {
      const rawFav = localStorage.getItem(FAVORITES_KEY);
      state.favorites = rawFav ? (JSON.parse(rawFav) || []) : [];
      if (!Array.isArray(state.favorites)) state.favorites = [];
    } catch (e) {
      state.favorites = [];
    }

    try {
      const rawMis = localStorage.getItem(MISSION_STATE_KEY);
      state.missionState = rawMis ? JSON.parse(rawMis) : null;
    } catch (e) {
      state.missionState = null;
    }

    try {
      const rawRot = localStorage.getItem(REUSE_ROTATION_KEY);
      const parsedRot = rawRot ? JSON.parse(rawRot) : {};
      state.reuseRotation = (parsedRot && typeof parsedRot === 'object' && !Array.isArray(parsedRot)) ? parsedRot : {};
    } catch (e) {
      state.reuseRotation = {};
    }

    ensureMissionState();
  }

  function saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
    } catch (e) {
      showToast('저장 공간이 부족해 기록 저장에 실패했습니다.');
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    } catch (e) {
      showToast('즐겨찾기 저장에 실패했습니다.');
    }
  }

  function saveReuseRotation() {
    try {
      localStorage.setItem(REUSE_ROTATION_KEY, JSON.stringify(state.reuseRotation));
    } catch (e) {
      console.error('아이디어 순환 저장 실패:', e);
    }
  }

  function saveActiveExplore() {
    try {
      const payload = {
        view: state.currentView,
        mode: state.exploreMode,
        itemId: state.currentItem ? state.currentItem.id : null
      };
      localStorage.setItem(ACTIVE_EXPLORE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.error('탐색 화면 저장 실패:', e);
    }
  }

  function addRecord(entry) {
    const prevTotal = computeStats().footprintsTotal;
    const now = new Date();
    const record = {
      id: 'rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      date: getTodayStr(now),
      timestamp: now.toISOString(),
      type: entry.type, // 'search' | 'recycle' | 'reuse' | 'mission'
      itemId: entry.itemId || null,
      missionId: entry.missionId || null,
      title: entry.title,
      material: entry.material || '',
      quantity: entry.quantity || 1,
      weightG: typeof entry.weightG === 'number' ? entry.weightG : null,
      co2Saved: typeof entry.co2Saved === 'number' ? Number(entry.co2Saved.toFixed(4)) : null,
      note: entry.note || ''
    };
    state.records.unshift(record);
    if (entry.type !== 'search') {
      const nextTotal = prevTotal + 1;
      const prevLaps = Math.floor(prevTotal / 10);
      const nextLaps = Math.floor(nextTotal / 10);
      if (nextLaps > prevLaps) {
        state.animateLapStamp = nextLaps;
      }
    }
    saveRecords();
    refreshAllDynamicUI();
    return record;
  }

  function computeStats() {
    let recycleCount = 0;
    let reuseCount = 0;
    let missionCount = 0;
    let co2Total = 0;

    for (const r of state.records) {
      if (r.type === 'recycle') {
        recycleCount++;
        if (typeof r.co2Saved === 'number' && !Number.isNaN(r.co2Saved)) {
          co2Total += r.co2Saved;
        }
      } else if (r.type === 'reuse') {
        reuseCount++;
      } else if (r.type === 'mission') {
        missionCount++;
      }
    }

    const footprintsTotal = recycleCount + reuseCount + missionCount;
    const pineEquiv = co2Total / 6.6;
    let stageIdx = 0;
    for (let i = PINE_STAGES.length - 1; i >= 0; i--) {
      if (co2Total >= PINE_STAGES[i].minCo2) {
        stageIdx = i;
        break;
      }
    }

    return {
      footprintsTotal,
      recycleCount,
      reuseCount,
      missionCount,
      co2Total,
      pineEquiv,
      stageIdx,
      stage: PINE_STAGES[stageIdx]
    };
  }

  /* =========================================================
   * 4. UI HELPERS, TOAST, NAVIGATION & DRAWER
   * ========================================================= */
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function switchView(viewName, options = {}) {
    state.currentView = viewName;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === 'view-' + viewName);
    });
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'explore' && options.mode) {
      setExploreMode(options.mode);
    }

    if (options.scrollTo) {
      setTimeout(() => {
        const target = document.getElementById(options.scrollTo);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (viewName === 'records') renderRecordsView();
    if (viewName === 'mission') renderMissionView();
    saveActiveExplore();
  }

  function openDrawer() {
    document.getElementById('side-drawer').classList.add('open');
    document.getElementById('drawer-backdrop').classList.add('open');
    document.getElementById('side-drawer').setAttribute('aria-hidden', 'false');
    document.getElementById('open-drawer-btn').setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    document.getElementById('side-drawer').classList.remove('open');
    document.getElementById('drawer-backdrop').classList.remove('open');
    document.getElementById('side-drawer').setAttribute('aria-hidden', 'true');
    document.getElementById('open-drawer-btn').setAttribute('aria-expanded', 'false');
  }

  function openModal(htmlContent) {
    document.getElementById('modal-body').innerHTML = htmlContent;
    document.getElementById('modal-backdrop').classList.add('open');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.remove('open');
  }

  /* =========================================================
   * 5. HOME & MISSION VIEWS
   * ========================================================= */
  function getMissionEmojiForRecord(rec) {
    if (rec.missionId) {
      const found = DAILY_MISSIONS.find((m) => m.id === rec.missionId);
      if (found) return found.emoji;
    }
    const byTitle = DAILY_MISSIONS.find((m) => m.title === rec.title);
    return byTitle ? byTitle.emoji : '🌱';
  }

  function renderHomeView() {
    const currentMission = getCurrentMission();
    const todayDoneCount = state.records.filter((r) => r.type === 'mission' && r.date === getTodayStr()).length;
    document.getElementById('home-mission-icon').textContent = currentMission.emoji;
    document.getElementById('home-mission-icon').style.fontSize = '1.6rem';
    document.getElementById('home-mission-title').textContent = currentMission.title;
    document.getElementById('home-mission-desc').textContent = currentMission.desc;
    const badge = document.getElementById('home-mission-badge');
    badge.textContent = todayDoneCount > 0 ? `오늘 ${todayDoneCount}회 실천 · 진행 중` : currentMission.themeLabel;
    badge.className = 'badge ' + (todayDoneCount > 0 ? 'badge-green' : 'badge-yellow');
  }

  function renderMissionView() {
    const today = getTodayStr();
    const currentMission = getCurrentMission();

    document.getElementById('mission-today-date').textContent = today + ' 현재 미션';
    document.getElementById('mission-theme-badge').textContent = currentMission.themeLabel;
    document.getElementById('mission-main-title').innerHTML =
      `<span class="mission-title-with-emoji"><span class="m-emoji">${escapeHtml(currentMission.emoji)}</span><span class="m-text">${escapeHtml(currentMission.title)}</span></span>`;
    document.getElementById('mission-main-desc').textContent = currentMission.desc;
    document.getElementById('mission-main-tip').textContent = currentMission.tip;
    document.getElementById('mission-main-illus').innerHTML = getEarthCharacterSVG(124, 'happy');

    const remaining = Array.isArray(state.missionState?.queue) ? state.missionState.queue.length : 0;
    document.getElementById('mission-queue-info').textContent =
      `이번 순환 남은 미션 ${remaining}개 · 완료하면 바로 다음 행동 미션으로 이어집니다.`;

    const listEl = document.getElementById('mission-today-done-list');
    const todayMissions = state.records.filter((r) => r.type === 'mission' && r.date === today);
    if (todayMissions.length === 0) {
      listEl.innerHTML = `
        <div class="info-block" style="text-align:center; margin-bottom:0;">
          <p class="small-muted">아직 오늘 완료한 미션이 없어요. 위 버튼을 눌러 첫 번째 🌱 초록발자국을 남겨 보세요!</p>
        </div>`;
    } else {
      listEl.innerHTML = todayMissions.map((r) => `
        <div class="mission-card-item completed" style="margin-bottom:8px;">
          <div class="mission-icon-box" style="width:42px; height:42px; font-size:1.25rem;">${escapeHtml(getMissionEmojiForRecord(r))}</div>
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:0.92rem; color:var(--deep-green); line-height:1.35; word-break:keep-all;">${escapeHtml(r.title)}</div>
            <div class="small-muted" style="margin-top:2px;">${escapeHtml(r.material || '환경 미션')} · 🌱 초록발자국 +1</div>
          </div>
          <span class="badge badge-green">완료</span>
        </div>
      `).join('');
    }
  }

  function isDuplicateCompletion(actionKey) {
    if (document.getElementById('modal-backdrop').classList.contains('open')) return true;
    const now = Date.now();
    if (state.lastCompleteKey === actionKey && now - state.lastCompleteAt < 700) {
      return true;
    }
    state.lastCompleteKey = actionKey;
    state.lastCompleteAt = now;
    return false;
  }

  function completeMission(mission) {
    if (!mission) return;
    if (isDuplicateCompletion('mission:' + mission.id)) return;

    addRecord({
      type: 'mission',
      missionId: mission.id,
      title: mission.title,
      material: `${mission.themeLabel} · ${mission.sdg}`,
      quantity: 1,
      co2Saved: null,
      note: '오늘의 환경 미션 실천 완료'
    });

    advanceMissionAfterComplete(mission);
    const nextMission = getCurrentMission();
    refreshAllDynamicUI();

    openModal(`
      <div style="text-align:center;">
        <span class="badge badge-green mb-8">환경 미션 완료!</span>
        <div style="margin:6px auto 10px;">${getEarthCharacterSVG(145, 'cheer')}</div>
        <h3 style="font-size:1.14rem; margin-bottom:6px;">
          <span class="mission-title-with-emoji"><span class="m-emoji">${escapeHtml(mission.emoji)}</span><span class="m-text">${escapeHtml(mission.title)} 완료!</span></span>
        </h3>
        <div style="font-size:1.12rem; font-weight:800; color:var(--deep-green); margin-bottom:8px;">🌱 초록발자국 +1</div>
        <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
          일상 속 작은 행동이 모여 더 푸른 지구를 만듭니다.<br />
          완료한 미션은 <strong>나의 기록</strong>에 저장되었어요.
        </p>
        <div class="info-block" style="text-align:left; font-size:0.82rem;">
          <div><strong>다음 이어지는 미션:</strong> ${escapeHtml(nextMission.emoji)} ${escapeHtml(nextMission.title)} <span class="badge badge-yellow">${escapeHtml(nextMission.themeLabel)}</span></div>
          <div class="small-muted mt-8">탄소 절감 추정량: 산정 자료 부족 (일반 행동 미션은 초록발자국 횟수로 기록됩니다)</div>
        </div>
        <div class="btn-grid-2 mt-12">
          <button class="btn btn-outline" id="modal-go-records" type="button">나의 기록 보기</button>
          <button class="btn btn-primary" id="modal-ok-btn" type="button">다음 미션 보기</button>
        </div>
      </div>
    `);

    document.getElementById('modal-ok-btn').addEventListener('click', closeModal);
    document.getElementById('modal-go-records').addEventListener('click', () => {
      closeModal();
      switchView('records');
    });
  }

  /* =========================================================
   * 6. EXPLORE: SEARCH, AI IMAGE RECOGNITION, RECYCLE & REUSE
   * ========================================================= */
  function setExploreMode(mode) {
    state.exploreMode = mode === 'reuse' ? 'reuse' : 'recycle';
    const recycleBtn = document.getElementById('mode-btn-recycle');
    const reuseBtn = document.getElementById('mode-btn-reuse');

    recycleBtn.classList.toggle('active', state.exploreMode === 'recycle');
    recycleBtn.setAttribute('aria-selected', String(state.exploreMode === 'recycle'));

    reuseBtn.classList.toggle('active', state.exploreMode === 'reuse');
    reuseBtn.classList.toggle('reuse-active', state.exploreMode === 'reuse');
    reuseBtn.setAttribute('aria-selected', String(state.exploreMode === 'reuse'));

    if (state.currentItem) {
      renderExploreResult(state.currentItem, { keepCurrentReusePair: true });
    }
    saveActiveExplore();
  }

  function normalizeSearchText(str) {
    return String(str || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function getItemById(id) {
    return ITEMS_DB.find((item) => item.id === id) || null;
  }

  function getItemLifeCategory(item) {
    if (!item) return 'packaging';
    return item.lifeCategory || ITEM_LIFE_CATEGORY_MAP[item.id] || 'packaging';
  }

  function getItemsByLifeCategory(catKey) {
    return ITEMS_DB.filter((item) => getItemLifeCategory(item) === catKey);
  }

  function resolveSearchQuery(rawQuery) {
    const q = normalizeSearchText(rawQuery);
    if (!q) return { status: 'empty' };

    // 1. 정확한 품목명 (띄어쓰기 무시)
    const exactItem = ITEMS_DB.find((item) => normalizeSearchText(item.name) === q);
    if (exactItem) return { status: 'direct', matchStep: 'exact', item: exactItem };

    // 2. 등록된 별칭 (품목 aliases + SEARCH_CONFIG.aliasGroups, 띄어쓰기 무시)
    const aliasItem = ITEMS_DB.find((item) =>
      item.aliases.some((a) => normalizeSearchText(a) === q)
    );
    if (aliasItem) return { status: 'direct', matchStep: 'alias', item: aliasItem };

    for (const group of SEARCH_CONFIG.aliasGroups) {
      if (group.words.some((w) => normalizeSearchText(w) === q)) {
        const target = getItemById(group.itemId);
        if (target) return { status: 'direct', matchStep: 'alias', item: target };
      }
    }

    // 2-1. 넓은 생활 분류 이름 검색 시 해당 분류 품목 목록 제안
    const matchedCategory = LIFE_CATEGORIES.find((cat) =>
      normalizeSearchText(cat.label) === q ||
      cat.searchWords.some((w) => normalizeSearchText(w) === q)
    );
    if (matchedCategory) {
      return { status: 'category', category: matchedCategory };
    }

    // 3. 입력한 말에서 찾은 품목 단어 (부품 우선 · 일상 품목 포함 · 오분류 방지)
    // 3-1. 부품 '뚜껑' 우선 (앞에 나온 용기·종이컵 재질을 뚜껑에 적용하지 않음)
    if (q.includes('뚜껑')) {
      return {
        status: 'direct',
        matchStep: 'word',
        matchedWord: '뚜껑',
        item: getItemById('lid'),
        hint: '찾으시는 부품인 ‘뚜껑’을 기준으로 안내해 드려요.'
      };
    }

    // 3-2. 일상 생활용품 핵심 단어 매칭 (수건·충전기·전구·가전·주방·문구·침구 등)
    const everydayKeywordRules = [
      { words: ['수건', '타월', '타올', '걸레', '행주'], itemId: 'towel' },
      { words: ['충전기', '어댑터', '아답터', '케이블', '전원선', '충전선', '멀티탭', '이어폰'], itemId: 'charger-cable' },
      { words: ['전구', '형광등', '백열등', '할로겐', '삼파장'], itemId: 'lightbulb' },
      { words: ['드라이기', '드라이어', '선풍기', '전기포트', '커피포트', '토스터', '다리미', '가전'], itemId: 'small-appliance' },
      { words: ['고무장갑', '실리콘'], itemId: 'rubber-gloves' },
      { words: ['프라이팬', '후라이팬', '냄비', '뚝배기'], itemId: 'frying-pan' },
      { words: ['치약', '폼클렌징', '선크림', '로션통', '화장품', '샴푸통', '세제통'], itemId: 'cosmetic-tube' },
      { words: ['볼펜', '형광펜', '샤프', '사인펜', '네임펜', '매직', '수정테이프'], itemId: 'pen-stationery' },
      { words: ['공책', '노트', '연습장', '전공책', '서류', 'A4', '달력'], itemId: 'notebook-paper' },
      { words: ['우산', '양산'], itemId: 'umbrella' },
      { words: ['이불', '베개', '담요', '쿠션', '방석'], itemId: 'bedding-pillow' },
      { words: ['신발', '운동화', '슬리퍼', '구두', '가방', '백팩', '에코백'], itemId: 'shoes-bag' },
      { words: ['헌옷', '티셔츠', '청바지', '셔츠', '바지', '코트', '패딩', '의류'], itemId: 'old-clothes' },
      { words: ['칫솔'], itemId: 'toothbrush' },
      { words: ['건전지', '배터리', '보조배터리'], itemId: 'battery' },
      { words: ['사기그릇', '도자기', '접시', '머그컵', '깨진유리'], itemId: 'ceramics-broken-glass' },
      { words: ['부탄가스', '스프레이', '에어스프레이'], itemId: 'butane-spray' }
    ];
    for (const rule of everydayKeywordRules) {
      if (rule.words.some((w) => q.includes(normalizeSearchText(w)))) {
        const target = getItemById(rule.itemId);
        if (target) return { status: 'direct', matchStep: 'word', item: target };
      }
    }

    // 3-3. '우유팩' vs '아이스팩' 구분
    if (q.endsWith('팩')) {
      if (q.includes('아이스') || q.includes('보냉') || q.includes('냉동')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '아이스팩', item: getItemById('ice-pack') };
      }
      if (q.includes('우유') || q.includes('두유') || q.includes('주스') || q.includes('멸균') || q.includes('살균') || q.includes('종이')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '종이팩', item: getItemById('milk-carton') };
      }
      return {
        status: 'ask',
        kind: 'pack',
        matchedWord: '팩',
        question: '어떤 팩인가요?',
        hint: '우유팩과 아이스팩은 배출 기준이 서로 달라요.'
      };
    }

    // 3-4. '용기' 단어 추출
    if (q.includes('용기')) {
      if (q.includes('플라스틱')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '플라스틱 용기', item: getItemById('plastic-container') };
      }
      if (q.includes('종이')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '종이 용기', item: getItemById('paper-container') };
      }
      return {
        status: 'ask',
        kind: 'container',
        matchedWord: '용기',
        question: '어떤 용기인가요?',
        hint: '입력하신 말에서 ‘용기’를 찾았어요.'
      };
    }

    // 3-5. '페트병' / '병'
    if (q.includes('페트병') || q.includes('생수병') || q.includes('음료수병') || q.includes('플라스틱병')) {
      return { status: 'direct', matchStep: 'word', matchedWord: '페트병', item: getItemById('pet-clear') };
    }
    if (q.endsWith('병') && !['질병', '감염병', '전염병', '성인병', '만성병'].includes(q)) {
      if (q.includes('유리') || q.includes('소주') || q.includes('맥주') || q.includes('와인') || q.includes('잼') || q.includes('소스')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '유리병', item: getItemById('glass-bottle') };
      }
      return {
        status: 'ask',
        kind: 'bottle',
        matchedWord: '병',
        question: '어떤 재질의 병인가요?',
        hint: '입력하신 말에서 ‘병’을 찾았어요.'
      };
    }

    // 3-6. '캔' (단어 끝이 '캔'일 때만 매칭 -> '캔들' 오분류 방지)
    if (q === '캔' || q.endsWith('캔')) {
      return { status: 'direct', matchStep: 'word', matchedWord: '캔', item: getItemById('aluminum-can') };
    }

    // 3-7. '봉투' / '봉지' / '비닐'
    if (q.includes('봉투') || q.includes('봉지') || q.includes('비닐')) {
      if (q.includes('종이')) {
        return {
          status: 'ask',
          kind: 'bag',
          matchedWord: '봉투',
          question: '종이 봉투인가요, 비닐 봉투인가요?',
          hint: '비닐 코팅 여부에 따라 종이류 또는 비닐류로 나뉘어요.'
        };
      }
      return { status: 'direct', matchStep: 'word', matchedWord: '봉투', item: getItemById('plastic-bag') };
    }

    // 3-8. '상자' / '박스'
    if (q.includes('상자') || q.includes('박스')) {
      if (q.includes('스티로폼') || q.includes('아이스') || q.includes('보냉')) {
        return { status: 'direct', matchStep: 'word', matchedWord: '스티로폼 상자', item: getItemById('styrofoam') };
      }
      return { status: 'direct', matchStep: 'word', matchedWord: '상자', item: getItemById('cardboard-box') };
    }

    // 3-9. '~통' 끝나는 단어 ('쓰레기통' 등 비음식 통 제외)
    if (q.endsWith('통') && !SEARCH_CONFIG.nonFoodTongWords.includes(q)) {
      return {
        status: 'ask',
        kind: 'tong',
        matchedWord: '통',
        question: '음식을 담는 용기인가요?',
        hint: '입력하신 말의 ‘통’을 확인했어요.'
      };
    }

    // 4. 등록되지 않은 검색어 -> 사용자 직접 선택 (분류 선택)
    return { status: 'unregistered', query: rawQuery };
  }

  function findItemByQuery(rawQuery) {
    const res = resolveSearchQuery(rawQuery);
    return res.status === 'direct' ? res.item : null;
  }

  function renderQuickChips() {
    const popEl = document.getElementById('popular-chips');
    const confEl = document.getElementById('confusing-chips');

    popEl.innerHTML = ITEMS_DB.filter((i) => i.popular).map((i) =>
      `<button class="chip" data-item-id="${i.id}" type="button">${escapeHtml(i.name)}</button>`
    ).join('');

    confEl.innerHTML = ITEMS_DB.filter((i) => i.confusing).map((i) =>
      `<button class="chip confusing" data-item-id="${i.id}" type="button">${escapeHtml(i.name)}</button>`
    ).join('');

    document.querySelectorAll('#popular-chips .chip, #confusing-chips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = ITEMS_DB.find((x) => x.id === btn.dataset.itemId);
        if (item) {
          document.getElementById('explore-search-input').value = item.name;
          clearValidationError();
          selectAndShowItem(item, true);
        }
      });
    });
  }

  function showValidationError(msg) {
    const el = document.getElementById('explore-validation-msg');
    el.textContent = msg;
    el.classList.add('show');
  }

  function clearValidationError() {
    const el = document.getElementById('explore-validation-msg');
    el.textContent = '';
    el.classList.remove('show');
  }

  function shuffleIdeaIds(ids) {
    const copy = ids.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildShuffledReuseQueue(allIds, recentPairs, excludeId = null) {
    const lastSet = new Set(Array.isArray(recentPairs?.[0]) ? recentPairs[0] : []);
    const prevSet = new Set(Array.isArray(recentPairs?.[1]) ? recentPairs[1] : []);
    const pool = shuffleIdeaIds(allIds.filter((id) => id !== excludeId));
    const frontNeed = excludeId ? 1 : 2;
    const tier1 = pool.filter((id) => !lastSet.has(id) && !prevSet.has(id));
    const tier2 = pool.filter((id) => !lastSet.has(id) && prevSet.has(id));
    const frontCandidates = [...tier1, ...tier2];
    const frontPicked = frontCandidates.slice(0, frontNeed);
    const frontSet = new Set(frontPicked);
    const tailPool = allIds.filter((id) => id !== excludeId && !frontSet.has(id));
    return [...frontPicked, ...shuffleIdeaIds(tailPool)];
  }

  function getReusePairForItem(item, forceRotate = false) {
    if (!Array.isArray(item.reuse) || item.reuse.length === 0) return [];
    const allIdeas = item.reuse;
    if (allIdeas.length <= 2) return allIdeas.slice();

    const allIds = allIdeas.map((x) => x.id);
    const validIdSet = new Set(allIds);
    let rot = state.reuseRotation[item.id];
    if (!rot || typeof rot !== 'object') {
      rot = { queue: [], currentPair: [], recentPairs: [] };
    }

    // Normalize & sanitize stored fields (and migrate legacy seenIds format if present)
    const prevRecent = Array.isArray(rot.recentPairs)
      ? rot.recentPairs.map((p) => (Array.isArray(p) ? p.filter((id) => validIdSet.has(id)) : [])).filter((p) => p.length > 0).slice(0, 2)
      : (Array.isArray(rot.lastPair) && rot.lastPair.length > 0 ? [rot.lastPair.filter((id) => validIdSet.has(id))] : []);
    rot.recentPairs = prevRecent;

    rot.currentPair = Array.isArray(rot.currentPair) ? rot.currentPair.filter((id) => validIdSet.has(id)) : [];

    if (Array.isArray(rot.queue)) {
      const seenInQueue = new Set();
      rot.queue = rot.queue.filter((id) => {
        if (!validIdSet.has(id) || seenInQueue.has(id)) return false;
        seenInQueue.add(id);
        return true;
      });
    } else {
      const legacySeen = new Set(Array.isArray(rot.seenIds) ? rot.seenIds : []);
      const unseenPool = allIds.filter((id) => !legacySeen.has(id));
      rot.queue = shuffleIdeaIds(unseenPool.length > 0 ? unseenPool : allIds);
      delete rot.seenIds;
      delete rot.order;
      delete rot.lastPair;
    }

    // On first encounter (no queue and no currentPair yet), shuffle once into queue
    if (rot.queue.length === 0 && rot.currentPair.length === 0 && rot.recentPairs.length === 0) {
      rot.queue = buildShuffledReuseQueue(allIds, []);
    }

    // Keep currently displayed pair unchanged (on page refresh, tab switch, favorite click)
    if (!forceRotate && rot.currentPair.length === 2) {
      const restored = rot.currentPair
        .map((id) => allIdeas.find((idea) => idea.id === id))
        .filter(Boolean);
      if (restored.length === 2) {
        state.reuseRotation[item.id] = rot;
        saveReuseRotation();
        return restored;
      }
    }

    let pickedIds = [];
    if (rot.queue.length >= 2) {
      pickedIds = rot.queue.slice(0, 2);
      rot.queue = rot.queue.slice(2);
    } else if (rot.queue.length === 1) {
      // Odd-count cycle tail: show the last 1 remaining idea first, and draw the 2nd cleanly from a new shuffled cycle
      const lastRemainingId = rot.queue[0];
      const freshCycle = buildShuffledReuseQueue(allIds, rot.recentPairs, lastRemainingId);
      pickedIds = [lastRemainingId, freshCycle[0]].filter(Boolean);
      rot.queue = freshCycle.slice(1);
    } else {
      // Cycle completed: reshuffle whole item list excluding immediately previous 2 (and preferring to avoid prior 2)
      const freshCycle = buildShuffledReuseQueue(allIds, rot.recentPairs, null);
      pickedIds = freshCycle.slice(0, 2);
      rot.queue = freshCycle.slice(2);
    }

    rot.currentPair = pickedIds;
    rot.recentPairs = [pickedIds, ...rot.recentPairs].slice(0, 2);
    state.reuseRotation[item.id] = rot;
    saveReuseRotation();

    return pickedIds
      .map((id) => allIdeas.find((idea) => idea.id === id))
      .filter(Boolean);
  }

  function isIdeaFavorite(itemId, ideaId) {
    const key = `${itemId}::${ideaId}`;
    return state.favorites.some((f) => f.key === key);
  }

  function toggleFavoriteIdea(item, idea) {
    const key = `${item.id}::${idea.id}`;
    const existingIdx = state.favorites.findIndex((f) => f.key === key);
    if (existingIdx >= 0) {
      state.favorites.splice(existingIdx, 1);
      showToast('즐겨찾기에서 해제되었어요.');
    } else {
      state.favorites.unshift({
        key,
        itemId: item.id,
        itemName: item.name,
        ideaId: idea.id,
        title: idea.title,
        difficulty: idea.difficulty,
        materials: idea.materials,
        steps: idea.steps,
        savedAt: new Date().toISOString()
      });
      showToast('재사용 아이디어가 즐겨찾기에 저장되었어요!');
    }
    saveFavorites();
    refreshAllDynamicUI();
    if (state.currentItem && state.currentItem.id === item.id && state.exploreMode === 'reuse') {
      renderExploreResult(state.currentItem, { keepCurrentReusePair: true });
    }
  }

  function selectAndShowItem(item, autoLogSearch = true, infoHint = '') {
    state.currentItem = item;
    state.quantity = 1;
    state.weightG = typeof item.defaultWeightG === 'number' ? item.defaultWeightG : null;
    if (Array.isArray(item.reuse) && item.reuse.length > 0) {
      state.currentReusePair = getReusePairForItem(item, true);
    } else {
      state.currentReusePair = [];
    }
    if (autoLogSearch) {
      addRecord({
        type: 'search',
        itemId: item.id,
        title: item.name,
        material: item.material,
        quantity: 1,
        co2Saved: null,
        note: state.exploreMode === 'reuse' ? '재사용 아이디어 조회' : '분리배출 방법 조회'
      });
    }
    renderExploreResult(item, { keepCurrentReusePair: true, infoHint });
    saveActiveExplore();
  }

  function handleSearchSubmit() {
    const input = document.getElementById('explore-search-input');
    const query = input.value.trim();
    if (!query) {
      showValidationError('물건 이름을 입력해 주세요.');
      input.focus();
      return;
    }
    clearValidationError();

    const res = resolveSearchQuery(query);
    if (res.status === 'direct' && res.item) {
      selectAndShowItem(res.item, true, res.hint || '');
    } else if (res.status === 'category' && res.category) {
      state.currentItem = null;
      renderNoSearchResult(query, res.category.key);
    } else if (res.status === 'ask') {
      state.currentItem = null;
      renderDisambiguationCard(query, res);
    } else {
      state.currentItem = null;
      renderNoSearchResult(query);
    }
  }

  function renderDisambiguationCard(query, res) {
    const container = document.getElementById('explore-result-container');
    let buttonsHtml = '';

    if (res.kind === 'container') {
      buttonsHtml = `
        <button class="chip" data-action="item" data-item-id="plastic-container" type="button">플라스틱 용기</button>
        <button class="chip" data-action="item" data-item-id="paper-container" type="button">종이 용기</button>
        <button class="chip confusing" data-action="mark-guide" type="button">잘 모르겠어요</button>
      `;
    } else if (res.kind === 'tong') {
      buttonsHtml = `
        <button class="chip" data-action="ask-container" type="button">네, 음식 용기예요</button>
        <button class="chip" data-action="item" data-item-id="plastic-container" type="button">플라스틱 용기</button>
        <button class="chip" data-action="item" data-item-id="paper-container" type="button">종이 용기</button>
        <button class="chip confusing" data-action="mark-guide" type="button">잘 모르겠어요</button>
        <button class="chip" data-action="unknown" type="button">아니요, 다른 물건이에요</button>
      `;
    } else if (res.kind === 'pack') {
      buttonsHtml = `
        <button class="chip" data-action="item" data-item-id="milk-carton" type="button">우유팩·종이팩</button>
        <button class="chip" data-action="item" data-item-id="ice-pack" type="button">아이스팩</button>
      `;
    } else if (res.kind === 'bottle') {
      buttonsHtml = `
        <button class="chip" data-action="item" data-item-id="pet-clear" type="button">투명 페트병</button>
        <button class="chip" data-action="item" data-item-id="glass-bottle" type="button">유리병</button>
        <button class="chip confusing" data-action="mark-guide" type="button">잘 모르겠어요</button>
      `;
    } else if (res.kind === 'bag') {
      buttonsHtml = `
        <button class="chip" data-action="item" data-item-id="plastic-bag" type="button">비닐 봉투</button>
        <button class="chip" data-action="item" data-item-id="cardboard-box" type="button">종이 상자·봉투</button>
      `;
    }

    container.innerHTML = `
      <div class="card card-warm" id="disambiguation-card">
        <div style="margin-bottom:10px;">
          <span class="badge badge-yellow mb-8">검색어: ${escapeHtml(query)}</span>
          <h3 style="font-size:1.12rem; margin-bottom:4px;">${escapeHtml(res.question)}</h3>
          <p class="small-muted" style="margin:0;">${escapeHtml(res.hint || '알맞은 종류를 한 번만 선택해 주세요.')}</p>
        </div>
        <div class="chip-wrap" id="disambiguation-choices">
          ${buttonsHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('#disambiguation-choices button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.action;
        if (act === 'item') {
          const target = getItemById(btn.dataset.itemId);
          if (target) selectAndShowItem(target, true);
        } else if (act === 'ask-container') {
          renderDisambiguationCard(query, {
            status: 'ask',
            kind: 'container',
            question: '어떤 용기인가요?',
            hint: '용기의 재질을 선택해 주세요.'
          });
        } else if (act === 'mark-guide') {
          renderContainerMarkGuide(query);
        } else if (act === 'unknown') {
          renderNoSearchResult(query);
        }
      });
    });
  }

  function renderContainerMarkGuide(query) {
    const container = document.getElementById('explore-result-container');
    container.innerHTML = `
      <div class="card card-warm" id="material-mark-guide-card">
        <span class="badge badge-yellow mb-8">재질 표시 확인 방법</span>
        <h3 style="font-size:1.08rem; margin-bottom:8px;">용기 바닥이나 옆면의 재활용 마크를 확인해 보세요</h3>
        <div class="info-block">
          <div class="info-block-title">♻️ 삼각형 화살표 안의 글자 확인하기</div>
          <p>
            • <strong>PP, PE, PS, PET, OTHER</strong> 또는 <strong>‘플라스틱’</strong> 표시가 있다면 → 플라스틱 용기예요.<br />
            • <strong>‘종이’</strong> 표시가 있고 손으로 구부러지는 펄프 재질이라면 → 종이 용기예요.
          </p>
        </div>
        <div class="info-block">
          <div class="info-block-title">🔎 표시가 없거나 헷갈릴 때</div>
          <p>음식물 양념·기름이 스며들어 지워지지 않거나 재질 표기를 전혀 알 수 없다면 일반쓰레기(종량제봉투)로 배출하는 것이 안전합니다.</p>
        </div>
        <div style="font-size:0.82rem; font-weight:700; color:var(--deep-green); margin-bottom:8px;">확인한 재질 바로 보기</div>
        <div class="chip-wrap" id="mark-guide-actions">
          <button class="chip" data-item-id="plastic-container" type="button">플라스틱(PP/PE/PS) 표시예요</button>
          <button class="chip" data-item-id="paper-container" type="button">종이 표시예요</button>
          <button class="chip confusing" data-action="other" type="button">다른 물건 선택하기</button>
        </div>
      </div>
    `;
    container.querySelectorAll('#mark-guide-actions button').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.action === 'other') {
          renderNoSearchResult(query);
          return;
        }
        const target = getItemById(btn.dataset.itemId);
        if (target) selectAndShowItem(target, true);
      });
    });
  }

  function renderNoSearchResult(query, preselectedCatKey = null) {
    const container = document.getElementById('explore-result-container');
    const initialCat = preselectedCatKey || null;

    function buildCategoryItemsHtml(catKey) {
      if (!catKey) return '';
      const catObj = LIFE_CATEGORIES.find((c) => c.key === catKey);
      const items = getItemsByLifeCategory(catKey);
      return `
        <div class="info-block mt-12" id="category-items-box" style="margin-bottom:0;">
          <div class="info-block-title">📂 ${escapeHtml(catObj ? catObj.label : '선택한 분류')} 등록 품목 (${items.length}개)</div>
          <p class="small-muted" style="margin:0 0 8px;">${escapeHtml(catObj ? catObj.desc : '')} — 아래 품목을 눌러 안내를 확인하세요.</p>
          <div class="chip-wrap" id="category-items-list">
            ${items.map((i) =>
              `<button class="chip" data-item-id="${i.id}" type="button">${escapeHtml(i.name)}</button>`
            ).join('')}
          </div>
        </div>
      `;
    }

    function draw(activeCatKey) {
      const headline = activeCatKey && preselectedCatKey
        ? '선택하신 분류의 품목이에요.'
        : '찾으시는 물건의 종류를 선택해 주세요.';
      const subText = activeCatKey && preselectedCatKey
        ? `“${escapeHtml(query)}” 분류에 등록된 품목 중 가장 가까운 항목을 골라 주세요.`
        : `“${escapeHtml(query)}”와 바로 일치하는 항목을 찾지 못했어요. 억지로 추정하지 않고 분류를 선택해 직접 고르실 수 있게 도와드릴게요.`;

      container.innerHTML = `
        <div class="card card-warm" id="no-search-result-card">
          <div style="text-align:center; padding:6px 0 12px;">
            <div style="font-size:1.8rem; margin-bottom:6px;">🔎</div>
            <h3 style="font-size:1.06rem; margin-bottom:6px;">${headline}</h3>
            <p class="small-muted" style="margin:0;">${subText}</p>
          </div>
          <div style="font-size:0.82rem; font-weight:700; color:var(--deep-green); margin-bottom:8px;">생활 분류 선택하기</div>
          <div class="chip-wrap" id="direct-category-chips">
            ${LIFE_CATEGORIES.map((c) => {
              const isActive = activeCatKey === c.key;
              return `<button class="chip${isActive ? ' active' : ''}" data-cat="${c.key}" type="button" style="${isActive ? 'background:var(--deep-green); color:#fff; border-color:var(--deep-green);' : ''}">${escapeHtml(c.label)}</button>`;
            }).join('')}
          </div>
          ${buildCategoryItemsHtml(activeCatKey)}
        </div>
      `;

      container.querySelectorAll('#direct-category-chips .chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          draw(btn.dataset.cat);
        });
      });

      container.querySelectorAll('#category-items-list .chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = getItemById(btn.dataset.itemId);
          if (item) selectAndShowItem(item, true);
        });
      });
    }

    draw(initialCat);
  }

  function computeCarbonEstimate(item, qty, weightG) {
    if (typeof item.co2PerKg !== 'number') {
      return { supported: false, validWeight: false, co2: null };
    }
    if (typeof weightG !== 'number' || Number.isNaN(weightG) || weightG <= 0) {
      return { supported: true, validWeight: false, co2: null };
    }
    return {
      supported: true,
      validWeight: true,
      co2: qty * (weightG / 1000) * item.co2PerKg
    };
  }

  function buildImpactPreviewHtml(item, mode, qty, weightG) {
    const calc = computeCarbonEstimate(item, qty, weightG);
    if (!calc.supported) {
      return `탄소 절감 추정량: <strong>산정 자료 부족</strong> <span class="small-muted">(절감량 0이 아닌 계수 미확보 품목 · 실천 완료 및 🌱 초록발자국 +1 정상 적립)</span>`;
    }
    if (!calc.validWeight) {
      return `<span style="color:var(--danger);">무게(g)를 입력해야 탄소 절감 추정량을 계산할 수 있어요.</span> <span class="small-muted">(개당 무게 g 입력 또는 표준 무게 적용)</span>`;
    }
    if (mode === 'recycle') {
      return `예상 탄소 절감 추정량: <strong>${calc.co2.toFixed(3)} kgCO₂eq</strong> <span class="small-muted">(${qty}개 × ${weightG}g × ${item.co2PerKg} kgCO₂eq/kg)</span>`;
    }
    return `재활용 시 참고 추정량: <strong>${calc.co2.toFixed(3)} kgCO₂eq</strong><br /><span class="small-muted">이 물건을 재활용했을 때의 비교값이에요. 개인 누적 탄소 절감량과 소나무 성장에는 더해지지 않아요.</span>`;
  }

  function renderExploreResult(item, options = {}) {
    const container = document.getElementById('explore-result-container');
    const mode = state.exploreMode;

    const badgeClass = item.recycleType === 'recycle'
      ? 'badge-green'
      : (item.recycleType === 'special' ? 'badge-yellow' : 'badge-red');

    const qty = state.quantity;
    const isCarbonSupported = typeof item.co2PerKg === 'number';
    const weightG = state.weightG;

    const weightRowHtml = isCarbonSupported ? `
      <div class="weight-input-row">
        <label for="explore-weight-input">개당 무게(g):</label>
        <input
          type="number"
          id="explore-weight-input"
          class="input-field"
          min="1"
          max="5000"
          step="1"
          value="${weightG !== null ? weightG : ''}"
          placeholder="무게 입력"
        />
        <button type="button" class="btn btn-outline btn-sm" id="btn-apply-std-weight">
          표준 무게(${item.defaultWeightG}g) 적용
        </button>
      </div>
      <div class="validation-msg" id="weight-validation-msg" style="margin-top:8px; margin-bottom:0;"></div>
    ` : '';

    const sliderHTML = `
      <div class="slider-box">
        <div class="slider-header">
          <span>실천 수량 조절</span>
          <span id="slider-qty-label">${qty}개</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          value="${qty}"
          class="eco-slider"
          id="explore-qty-slider"
          aria-label="실천 수량 슬라이더"
        />
        ${weightRowHtml}
        <div class="slider-impact-preview" id="slider-impact-preview">
          ${buildImpactPreviewHtml(item, mode, qty, weightG)}
        </div>
      </div>
    `;

    if (mode === 'recycle') {
      const r = item.recycling;
      container.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <div>
              <div style="font-size:0.78rem; color:var(--text-muted); font-weight:600;">${escapeHtml(item.category)} · ${escapeHtml(item.material)}</div>
              <h2 style="font-size:1.25rem;">${escapeHtml(item.name)}</h2>
            </div>
            <span class="badge ${badgeClass}">${escapeHtml(item.badgeText)}</span>
          </div>

          <div class="info-block">
            <div class="info-block-title">♻️ 올바른 분리배출 방법</div>
            <p>${escapeHtml(r.method)}</p>
          </div>
          <div class="info-block">
            <div class="info-block-title">💧 분리배출 전 세척 및 헹굼</div>
            <p>${escapeHtml(r.rinse)}</p>
          </div>
          <div class="info-block">
            <div class="info-block-title">🏷️ 라벨·뚜껑·부속품 분리</div>
            <p>${escapeHtml(r.parts)}</p>
          </div>
          <div class="info-block">
            <div class="info-block-title">🗑️ 일반쓰레기 배출 여부</div>
            <p><strong>${escapeHtml(r.isTrash)}</strong></p>
          </div>
          <div class="info-block">
            <div class="info-block-title">⚠️ 분리배출 시 주의사항</div>
            <p>${escapeHtml(r.caution)}</p>
          </div>
          <div class="small-muted" style="margin-top:6px;">출처: ${escapeHtml(r.source)}</div>

          <div class="switch-banner">
            <p>잠깐! 버리기 전에 다시 활용해 볼까요?</p>
            <button class="btn btn-outline btn-sm" id="btn-switch-to-reuse" type="button">
              ✨ 재사용 아이디어 확인하기
            </button>
          </div>

          ${sliderHTML}

          <button class="btn btn-primary btn-block" id="btn-complete-recycle" type="button">
            ♻️ 올바르게 분리배출 완료!
          </button>
        </div>
      `;

      document.getElementById('btn-switch-to-reuse').addEventListener('click', () => {
        setExploreMode('reuse');
      });
      bindSliderAndComplete('recycle', item);
    } else {
      // Reuse Mode: show 2 rotated ideas at a time
      const hasIdeas = Array.isArray(item.reuse) && item.reuse.length > 0;
      let shownIdeas = [];
      if (hasIdeas) {
        if (options.keepCurrentReusePair && state.currentReusePair.length > 0) {
          shownIdeas = state.currentReusePair;
        } else {
          shownIdeas = getReusePairForItem(item, false);
          state.currentReusePair = shownIdeas;
        }
      }

      const ideasHTML = hasIdeas
        ? shownIdeas.map((idea) => {
            const favSaved = isIdeaFavorite(item.id, idea.id);
            return `
              <div class="idea-card" data-idea-id="${escapeHtml(idea.id)}">
                <div class="idea-header">
                  <span class="idea-title">💡 ${escapeHtml(idea.title)}</span>
                  <span class="badge badge-green">${escapeHtml(idea.difficulty)}</span>
                </div>
                <div class="idea-meta"><strong>준비물:</strong> ${escapeHtml(idea.materials)}</div>
                <ol class="idea-steps">
                  ${idea.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
                </ol>
                <div class="idea-footer">
                  <button
                    type="button"
                    class="btn-fav ${favSaved ? 'saved' : ''}"
                    data-idea-id="${escapeHtml(idea.id)}"
                  >
                    ${favSaved ? '★ 저장됨' : '☆ 즐겨찾기'}
                  </button>
                </div>
              </div>
            `;
          }).join('') + (item.reuse.length > 2 ? `
            <button type="button" class="btn btn-outline btn-sm btn-block mb-8" id="btn-other-ideas">
              🔄 다른 아이디어 보기
            </button>
          ` : '')
        : `
            <div class="info-block" style="background:#FFF8EC; border-color:rgba(217,173,62,0.4);">
              <div class="info-block-title">⚠️ 재사용 비권장 품목 안내</div>
              <p>${escapeHtml(item.notRecommendedReason || '위생 또는 안전상 재사용을 권장하지 않는 품목입니다. 아래 버튼을 눌러 올바른 분리배출 방법을 확인해 주세요.')}</p>
            </div>
          `;

      container.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <div>
              <div style="font-size:0.78rem; color:var(--text-muted); font-weight:600;">재사용·업사이클링 모드 · ${escapeHtml(item.material)}</div>
              <h2 style="font-size:1.25rem;">${escapeHtml(item.name)}</h2>
            </div>
            <span class="badge badge-green">${hasIdeas ? '재사용 아이디어' : '안전 배출 권장'}</span>
          </div>

          ${ideasHTML}

          <div class="switch-banner">
            <p>${hasIdeas ? '재사용이 어렵거나 이미 수명을 다했나요?' : '안전하고 올바른 처리 방법을 확인해 보세요.'}</p>
            <button class="btn btn-outline btn-sm" id="btn-switch-to-recycle" type="button">
              ♻️ 분리배출 방법 보기
            </button>
          </div>

          ${hasIdeas ? `
            ${sliderHTML}
            <button class="btn btn-sage btn-block" id="btn-complete-reuse" type="button">
              ✨ 버리지 않고 재사용 실천 완료!
            </button>
          ` : ''}
        </div>
      `;

      if (hasIdeas) {
        container.querySelectorAll('.btn-fav').forEach((btn) => {
          btn.addEventListener('click', () => {
            const targetIdea = item.reuse.find((x) => x.id === btn.dataset.ideaId);
            if (targetIdea) toggleFavoriteIdea(item, targetIdea);
          });
        });
        const otherBtn = document.getElementById('btn-other-ideas');
        if (otherBtn) {
          otherBtn.addEventListener('click', () => {
            state.currentReusePair = getReusePairForItem(item, true);
            renderExploreResult(item, { keepCurrentReusePair: true });
          });
        }
      }

      document.getElementById('btn-switch-to-recycle').addEventListener('click', () => {
        setExploreMode('recycle');
      });
      if (hasIdeas) bindSliderAndComplete('reuse', item);
    }
  }

  function bindSliderAndComplete(mode, item) {
    const slider = document.getElementById('explore-qty-slider');
    const qtyLabel = document.getElementById('slider-qty-label');
    const preview = document.getElementById('slider-impact-preview');
    const weightInput = document.getElementById('explore-weight-input');
    const stdWeightBtn = document.getElementById('btn-apply-std-weight');
    const weightValMsg = document.getElementById('weight-validation-msg');

    function updateImpactText() {
      if (preview) {
        preview.innerHTML = buildImpactPreviewHtml(item, mode, state.quantity, state.weightG);
      }
    }

    if (slider) {
      slider.addEventListener('input', () => {
        const val = Number(slider.value) || 1;
        state.quantity = val;
        qtyLabel.textContent = val + '개';
        updateImpactText();
      });
    }

    if (weightInput) {
      weightInput.addEventListener('input', () => {
        const raw = weightInput.value.trim();
        const parsed = raw === '' ? null : Number(raw);
        state.weightG = (parsed !== null && !Number.isNaN(parsed) && parsed > 0) ? parsed : null;
        if (weightValMsg) weightValMsg.classList.remove('show');
        updateImpactText();
      });
    }

    if (stdWeightBtn) {
      stdWeightBtn.addEventListener('click', () => {
        state.weightG = item.defaultWeightG;
        if (weightInput) weightInput.value = item.defaultWeightG;
        if (weightValMsg) weightValMsg.classList.remove('show');
        updateImpactText();
      });
    }

    const btnId = mode === 'recycle' ? 'btn-complete-recycle' : 'btn-complete-reuse';
    const completeBtn = document.getElementById(btnId);
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        const qty = state.quantity || 1;
        const calc = computeCarbonEstimate(item, qty, state.weightG);

        // If item uses weight-based factor but weight is missing/invalid, guide user cleanly
        if (calc.supported && !calc.validWeight) {
          if (weightValMsg) {
            weightValMsg.textContent = '개당 무게(g)를 입력하거나 ‘표준 무게 적용’ 버튼을 눌러 주세요.';
            weightValMsg.classList.add('show');
          }
          if (weightInput) weightInput.focus();
          return;
        }

        if (isDuplicateCompletion(`${mode}:${item.id}`)) return;

        // Only recycling adds to personal cumulative CO2 & pine growth; reuse keeps reference value separate
        const co2Saved = (mode === 'recycle' && calc.supported && calc.validWeight) ? calc.co2 : null;
        const reuseRefCo2 = (mode === 'reuse' && calc.supported && calc.validWeight) ? calc.co2 : null;

        addRecord({
          type: mode,
          itemId: item.id,
          title: item.name,
          material: item.material,
          quantity: qty,
          weightG: calc.validWeight ? state.weightG : null,
          co2Saved,
          note: mode === 'recycle' ? '올바른 분리배출 실천 완료' : '버리지 않고 재사용 실천 완료'
        });

        showContributionPopup(mode, item, qty, co2Saved, reuseRefCo2);
      });
    }
  }

  function showContributionPopup(mode, item, qty, co2Saved, reuseRefCo2 = null) {
    let idx = Number(localStorage.getItem(POPUP_INDEX_KEY) || 0);
    const theme = CONTRIBUTION_THEMES[idx % CONTRIBUTION_THEMES.length];
    localStorage.setItem(POPUP_INDEX_KEY, String((idx + 1) % CONTRIBUTION_THEMES.length));

    const stats = computeStats();
    let co2Text = '';
    if (mode === 'recycle' && typeof co2Saved === 'number') {
      co2Text = `탄소 절감 추정량: <strong>+${co2Saved.toFixed(3)} kgCO₂eq</strong>`;
    } else if (mode === 'reuse' && typeof reuseRefCo2 === 'number') {
      co2Text = `탄소 절감 추정량: <strong>재사용 직접 산정 자료 부족</strong><br /><span class="small-muted">재활용 시 참고 추정량: ${reuseRefCo2.toFixed(3)} kgCO₂eq (이 물건을 재활용했을 때의 비교값이에요 · 누적 및 소나무 미합산)</span>`;
    } else {
      co2Text = `탄소 절감 추정량: <strong>산정 자료 부족</strong>`;
    }

    openModal(`
      <div style="text-align:center;">
        <span class="badge badge-green mb-8">${mode === 'recycle' ? '♻️ 분리배출 실천 완료' : '✨ 재사용 실천 완료'}</span>
        <div style="margin:6px auto 8px;">${getAnimalIllustrationSVG(theme.type)}</div>
        <h3 style="font-size:1.18rem; margin-bottom:6px;">${escapeHtml(theme.title)}</h3>
        <p style="font-size:0.87rem; color:var(--text); margin:0 0 10px; word-break:keep-all;">
          ${escapeHtml(theme.message)}
        </p>
        <div style="margin-bottom:10px;">
          <span class="badge badge-yellow">🏅 ${escapeHtml(theme.sdgBadge)}</span>
        </div>
        <div class="info-block" style="text-align:left; font-size:0.83rem;">
          <div style="font-size:0.98rem; font-weight:800; color:var(--deep-green); margin-bottom:6px;">
            🌱 초록발자국 +1 <span class="small-muted" style="font-weight:500;">(누적 ${stats.footprintsTotal}개)</span>
          </div>
          <div><strong>실천 품목:</strong> ${escapeHtml(item.name)} (${qty}개)</div>
          <div style="margin-top:4px;">${co2Text}</div>
          <div style="margin-top:4px;"><strong>현재 소나무 성장 단계:</strong> ${stats.stage.emoji} ${stats.stage.name} (누적 ${stats.co2Total.toFixed(3)} kgCO₂eq)</div>
        </div>
        <div class="btn-grid-2 mt-12">
          <button class="btn btn-outline" id="contrib-go-records" type="button">나의 기록 확인</button>
          <button class="btn btn-primary" id="contrib-close-btn" type="button">계속 실천하기</button>
        </div>
      </div>
    `);

    document.getElementById('contrib-close-btn').addEventListener('click', closeModal);
    document.getElementById('contrib-go-records').addEventListener('click', () => {
      closeModal();
      switchView('records');
    });
  }

  /* =========================================================
   * 7. RECORDS, DASHBOARD, PINE GROWTH, JSON BACKUP/RESTORE
   * ========================================================= */
  function renderHeaderPinePill() {
    const stats = computeStats();
    document.getElementById('header-pine-emoji').textContent = stats.stage.emoji;
    document.getElementById('header-pine-label').textContent = stats.stage.name;
  }

  function renderMonthlyChart() {
    const chartEl = document.getElementById('monthly-chart');
    const now = new Date();
    const months = [];
    for (let offset = 5; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months.push({
        key,
        label: `${d.getMonth() + 1}월`,
        recycle: 0,
        reuse: 0,
        mission: 0
      });
    }

    for (const r of state.records) {
      if (!r.date || r.type === 'search') continue;
      const mKey = r.date.slice(0, 7);
      const bucket = months.find((m) => m.key === mKey);
      if (bucket && (r.type === 'recycle' || r.type === 'reuse' || r.type === 'mission')) {
        bucket[r.type]++;
      }
    }

    const maxTotal = Math.max(1, ...months.map((m) => m.recycle + m.reuse + m.mission));

    chartEl.innerHTML = months.map((m) => {
      const total = m.recycle + m.reuse + m.mission;
      const heightPct = total === 0 ? 4 : Math.max(12, Math.round((total / maxTotal) * 86));
      const recPct = total ? (m.recycle / total) * 100 : 0;
      const reuPct = total ? (m.reuse / total) * 100 : 0;
      const misPct = total ? (m.mission / total) * 100 : 0;

      return `
        <div class="chart-col" title="${m.label}: 분리배출 ${m.recycle}, 재사용 ${m.reuse}, 미션 ${m.mission}">
          <span class="chart-count">${total}</span>
          <div class="chart-bar-stack" style="height:${heightPct}%;">
            ${m.recycle ? `<div class="chart-seg-recycle" style="height:${recPct}%;"></div>` : ''}
            ${m.reuse ? `<div class="chart-seg-reuse" style="height:${reuPct}%;"></div>` : ''}
            ${m.mission ? `<div class="chart-seg-mission" style="height:${misPct}%;"></div>` : ''}
          </div>
          <span class="chart-label">${m.label}</span>
        </div>
      `;
    }).join('');
  }

  function getFootprintGaugeInfo(total) {
    const count = Math.max(0, Number(total) || 0);
    const laps = Math.floor(count / 10);
    if (count === 0) {
      return { count: 0, laps: 0, pct: 0, lapsText: '', statusText: '첫 발자국을 남겨보세요' };
    }
    if (count % 10 === 0) {
      return { count, laps, pct: 100, lapsText: `${laps}바퀴 완주`, statusText: `${laps}바퀴 완성` };
    }
    const rem = count % 10;
    const left = 10 - rem;
    const targetLap = laps + 1;
    return {
      count,
      laps,
      pct: rem * 10,
      lapsText: laps > 0 ? `${laps}바퀴 완주` : '',
      statusText: targetLap === 1 ? `첫 바퀴까지 ${left}개` : `${targetLap}바퀴 완주까지 ${left}개`
    };
  }

  function renderRecordsView() {
    const stats = computeStats();
    const gauge = getFootprintGaugeInfo(stats.footprintsTotal);

    // Dashboard numbers (Footprints & circular gauge strictly derived from valid records)
    document.getElementById('stat-footprints-total').textContent = `누적 ${gauge.count}개`;
    document.getElementById('footprint-cycle-status').textContent = gauge.statusText;

    const ringFill = document.getElementById('footprint-ring-fill');
    if (ringFill) {
      const circumference = 2 * Math.PI * 58;
      const offset = circumference * (1 - gauge.pct / 100);
      ringFill.setAttribute('stroke-dasharray', circumference.toFixed(6));
      ringFill.setAttribute('stroke-dashoffset', offset.toFixed(6));
      ringFill.style.strokeOpacity = gauge.pct === 0 ? '0' : '1';
      ringFill.style.strokeLinecap = gauge.pct === 100 ? 'butt' : 'round';
      ringFill.dataset.pct = String(gauge.pct);
    }

    // Earth lap completion stamps (1..5 individual stamps in 1 row; 6+ grouped as 🌍 × N)
    const stampsWrap = document.getElementById('footprint-stamps-wrap');
    if (stampsWrap) {
      const shouldPop = state.currentView === 'records' && state.animateLapStamp === gauge.laps && gauge.laps > 0;
      if (gauge.laps <= 0) {
        stampsWrap.classList.remove('show');
        stampsWrap.innerHTML = '';
        delete stampsWrap.dataset.laps;
        delete stampsWrap.dataset.poppedLap;
      } else {
        stampsWrap.classList.add('show');
        stampsWrap.dataset.laps = String(gauge.laps);
        let rowHtml = '';
        if (gauge.laps <= 5) {
          const items = [];
          for (let i = 0; i < gauge.laps; i++) {
            const isNew = shouldPop && i === gauge.laps - 1;
            items.push(`<span class="footprint-stamp${isNew ? ' stamp-pop' : ''}" aria-hidden="true">🌍</span>`);
          }
          rowHtml = `<div class="footprint-stamps-row">${items.join('')}</div>`;
        } else {
          rowHtml = `
            <div class="footprint-stamps-row">
              <span class="footprint-stamp-multi">
                <span class="footprint-stamp${shouldPop ? ' stamp-pop' : ''}" aria-hidden="true">🌍</span>
                <span class="footprint-stamp-times">× ${gauge.laps}</span>
              </span>
            </div>
          `;
        }
        stampsWrap.innerHTML = `
          ${rowHtml}
          <div class="footprint-laps-label" id="footprint-laps-label">${escapeHtml(gauge.lapsText)}</div>
        `;
        if (shouldPop) {
          stampsWrap.dataset.poppedLap = String(gauge.laps);
          state.animateLapStamp = null;
        } else {
          delete stampsWrap.dataset.poppedLap;
        }
      }
    }

    document.getElementById('stat-recycle-count').textContent = stats.recycleCount + '회';
    document.getElementById('stat-reuse-count').textContent = stats.reuseCount + '회';
    document.getElementById('stat-mission-count').textContent = stats.missionCount + '회';
    document.getElementById('stat-co2-total').textContent = stats.co2Total.toFixed(2) + ' kg';
    document.getElementById('stat-pine-equiv').textContent = stats.pineEquiv.toFixed(3) + ' 그루';
    document.getElementById('fav-tab-count').textContent = state.favorites.length > 0 ? `(${state.favorites.length})` : '';

    renderMonthlyChart();

    // Pine growth system
    document.getElementById('pine-stage-svg').innerHTML = getPineStageSVG(stats.stageIdx);
    document.getElementById('pine-stage-badge').textContent = `현재 단계 (${stats.stageIdx + 1}/5): ${stats.stage.emoji} ${stats.stage.name}`;
    document.getElementById('pine-stage-desc').textContent = stats.stage.desc;

    if (stats.stage.nextCo2 === null) {
      document.getElementById('pine-stage-goal').textContent = `최고 단계 달성! (누적 ${stats.co2Total.toFixed(3)} kgCO₂eq)`;
      document.getElementById('pine-progress-fill').style.width = '100%';
    } else {
      const remain = Math.max(0, stats.stage.nextCo2 - stats.co2Total);
      const span = stats.stage.nextCo2 - stats.stage.minCo2;
      const pct = Math.min(100, Math.max(0, ((stats.co2Total - stats.stage.minCo2) / span) * 100));
      const nextName = PINE_STAGES[stats.stageIdx + 1].name;
      document.getElementById('pine-stage-goal').textContent = `다음 단계 '${nextName}'까지 ${remain.toFixed(3)} kgCO₂eq 남음`;
      document.getElementById('pine-progress-fill').style.width = pct.toFixed(1) + '%';
    }

    const filter = state.recordsFilter;
    const listEl = document.getElementById('records-list-container');

    // Favorites Tab View
    if (filter === 'favorites') {
      document.getElementById('records-total-label').textContent = `즐겨찾기 ${state.favorites.length}건`;
      if (state.favorites.length === 0) {
        listEl.innerHTML = `
          <div class="info-block" style="text-align:center; padding:18px;">
            <div style="font-size:1.5rem; margin-bottom:4px;">☆</div>
            <div style="font-weight:700; color:var(--deep-green);">저장된 재사용 아이디어가 없어요</div>
            <p class="small-muted" style="margin:4px 0 0;">재사용 아이디어의 ☆를 누르면 여기에 모여요.</p>
          </div>
        `;
        return;
      }

      listEl.innerHTML = state.favorites.map((fav) => `
        <div class="idea-card">
          <div class="idea-header">
            <div>
              <span class="badge badge-green" style="margin-bottom:4px;">${escapeHtml(fav.itemName)}</span>
              <div class="idea-title">💡 ${escapeHtml(fav.title)}</div>
            </div>
            <span class="badge badge-yellow">${escapeHtml(fav.difficulty || '')}</span>
          </div>
          <div class="idea-meta"><strong>준비물:</strong> ${escapeHtml(fav.materials || '')}</div>
          ${Array.isArray(fav.steps) && fav.steps.length ? `
            <ol class="idea-steps">
              ${fav.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ol>
          ` : ''}
          <div class="idea-footer">
            <button type="button" class="btn-fav saved btn-unfav-record" data-fav-key="${escapeHtml(fav.key)}">
              ★ 저장됨 · 해제
            </button>
          </div>
        </div>
      `).join('');

      listEl.querySelectorAll('.btn-unfav-record').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.favorites = state.favorites.filter((f) => f.key !== btn.dataset.favKey);
          saveFavorites();
          refreshAllDynamicUI();
          if (state.currentItem && state.exploreMode === 'reuse') {
            renderExploreResult(state.currentItem, { keepCurrentReusePair: true });
          }
          showToast('즐겨찾기에서 해제되었어요.');
        });
      });
      return;
    }

    // Records list
    const filtered = filter === 'all'
      ? state.records
      : state.records.filter((r) => r.type === filter);

    document.getElementById('records-total-label').textContent = `표시 ${filtered.length}건 / 전체 ${state.records.length}건`;

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="info-block" style="text-align:center; padding:18px;">
          <div style="font-size:1.5rem; margin-bottom:4px;">🌱</div>
          <div style="font-weight:700; color:var(--deep-green);">아직 저장된 기록이 없어요</div>
          <p class="small-muted" style="margin:4px 0 0;">탐색 화면에서 물건을 찾아 실천하거나 오늘의 미션을 완료해 보세요!</p>
        </div>
      `;
      return;
    }

    const typeMeta = {
      recycle: { label: '♻️ 분리배출', cls: 'badge-green' },
      reuse: { label: '✨ 재사용', cls: 'badge-blue' },
      mission: { label: '🌞 환경 미션', cls: 'badge-yellow' },
      search: { label: '🔍 검색 조회', cls: 'badge-green' }
    };

    listEl.innerHTML = filtered.map((r) => {
      const tm = typeMeta[r.type] || { label: r.type, cls: 'badge-green' };
      const co2Str = typeof r.co2Saved === 'number'
        ? ` · 절감 추정 ${r.co2Saved.toFixed(3)} kgCO₂eq`
        : (r.type !== 'search' ? ' · 산정 자료 부족' : '');
      const qtyStr = r.type === 'recycle' || r.type === 'reuse' ? ` · ${r.quantity || 1}개` : '';
      const fpStr = r.type !== 'search' ? ' · 🌱 +1' : '';
      const titleDisplay = r.type === 'mission'
        ? `<span class="mission-title-with-emoji"><span class="m-emoji">${escapeHtml(getMissionEmojiForRecord(r))}</span><span class="m-text">${escapeHtml(r.title)}</span></span>`
        : escapeHtml(r.title);
      return `
        <div class="record-item">
          <div class="record-top">
            <div style="min-width:0;">
              <div class="record-title">${titleDisplay}</div>
              <div class="record-meta">${escapeHtml(r.date)}${qtyStr}${fpStr}${co2Str}</div>
            </div>
            <span class="badge ${tm.cls}">${tm.label}</span>
          </div>
          ${r.note ? `<div class="small-muted" style="margin-bottom:8px;">메모: ${escapeHtml(r.note)}</div>` : ''}
          <div class="record-actions">
            <button class="btn btn-outline btn-sm btn-edit-record" data-id="${r.id}" type="button">수정</button>
            <button class="btn btn-danger btn-sm btn-del-record" data-id="${r.id}" type="button">삭제</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.btn-edit-record').forEach((btn) => {
      btn.addEventListener('click', () => openEditRecordModal(btn.dataset.id));
    });
    listEl.querySelectorAll('.btn-del-record').forEach((btn) => {
      btn.addEventListener('click', () => deleteRecord(btn.dataset.id));
    });
  }

  function openEditRecordModal(id) {
    const rec = state.records.find((r) => r.id === id);
    if (!rec) return;

    const linkedItem = rec.itemId ? ITEMS_DB.find((x) => x.id === rec.itemId) : null;
    const canRecalcCo2 = rec.type === 'recycle' && linkedItem && typeof linkedItem.co2PerKg === 'number';

    openModal(`
      <div>
        <h3 style="font-size:1.1rem; margin-bottom:10px;">✏️ 기록 수정</h3>
        <label style="display:block; font-size:0.8rem; font-weight:700; margin-bottom:4px;">제목 / 품목명</label>
        <input type="text" id="edit-rec-title" class="input-field mb-8" value="${escapeHtml(rec.title)}" />

        ${(rec.type === 'recycle' || rec.type === 'reuse') ? `
          <label style="display:block; font-size:0.8rem; font-weight:700; margin-bottom:4px;">실천 수량 (1~20개)</label>
          <input type="number" id="edit-rec-qty" class="input-field mb-8" min="1" max="20" value="${rec.quantity || 1}" />
        ` : ''}

        <label style="display:block; font-size:0.8rem; font-weight:700; margin-bottom:4px;">메모</label>
        <textarea id="edit-rec-note" class="textarea-field mb-8" rows="2">${escapeHtml(rec.note || '')}</textarea>

        <div class="validation-msg" id="edit-rec-validation"></div>
        <div class="btn-grid-2">
          <button class="btn btn-outline" id="edit-rec-cancel" type="button">취소</button>
          <button class="btn btn-primary" id="edit-rec-save" type="button">저장</button>
        </div>
      </div>
    `);

    document.getElementById('edit-rec-cancel').addEventListener('click', closeModal);
    document.getElementById('edit-rec-save').addEventListener('click', () => {
      const newTitle = document.getElementById('edit-rec-title').value.trim();
      const newNote = document.getElementById('edit-rec-note').value.trim();
      const qtyInput = document.getElementById('edit-rec-qty');
      const valEl = document.getElementById('edit-rec-validation');

      if (!newTitle) {
        valEl.textContent = '제목 또는 품목명을 입력해 주세요.';
        valEl.classList.add('show');
        return;
      }

      if (qtyInput) {
        const q = Number(qtyInput.value);
        if (!Number.isInteger(q) || q < 1 || q > 20) {
          valEl.textContent = '수량은 1에서 20 사이의 정수로 입력해 주세요.';
          valEl.classList.add('show');
          return;
        }
        rec.quantity = q;
        if (canRecalcCo2) {
          const w = typeof rec.weightG === 'number' && rec.weightG > 0 ? rec.weightG : linkedItem.defaultWeightG;
          rec.co2Saved = Number((q * (w / 1000) * linkedItem.co2PerKg).toFixed(4));
        }
      }

      rec.title = newTitle;
      rec.note = newNote;
      saveRecords();
      refreshAllDynamicUI();
      closeModal();
      showToast('기록이 수정되었습니다.');
    });
  }

  function deleteRecord(id) {
    openModal(`
      <div style="text-align:center;">
        <h3 style="font-size:1.08rem; margin-bottom:8px;">이 기록을 삭제할까요?</h3>
        <p class="small-muted" style="margin:0 0 14px;">삭제한 기록은 복구할 수 없습니다.</p>
        <div class="btn-grid-2">
          <button class="btn btn-outline" id="del-cancel" type="button">취소</button>
          <button class="btn btn-danger" id="del-confirm" type="button">삭제하기</button>
        </div>
      </div>
    `);
    document.getElementById('del-cancel').addEventListener('click', closeModal);
    document.getElementById('del-confirm').addEventListener('click', () => {
      state.records = state.records.filter((r) => r.id !== id);
      saveRecords();
      refreshAllDynamicUI();
      closeModal();
      showToast('기록이 삭제되었습니다.');
    });
  }

  function resetAllRecords() {
    openModal(`
      <div style="text-align:center;">
        <h3 style="font-size:1.08rem; margin-bottom:8px;">데이터를 초기화할까요?</h3>
        <p class="small-muted" style="margin:0 0 14px;">이 브라우저에 저장된 데이터가 모두 삭제돼요. 필요하면 먼저 데이터 백업으로 파일 보관해 주세요.</p>
        <div class="btn-grid-2">
          <button class="btn btn-outline" id="reset-cancel" type="button">취소</button>
          <button class="btn btn-danger" id="reset-confirm" type="button">데이터 초기화</button>
        </div>
      </div>
    `);
    document.getElementById('reset-cancel').addEventListener('click', closeModal);
    document.getElementById('reset-confirm').addEventListener('click', () => {
      state.records = [];
      state.favorites = [];
      state.reuseRotation = {};
      state.currentReusePair = [];
      state.animateLapStamp = null;
      state.missionState = null;
      saveRecords();
      saveFavorites();
      saveReuseRotation();
      localStorage.removeItem(ACTIVE_EXPLORE_KEY);
      localStorage.removeItem(MISSION_STATE_KEY);
      ensureMissionState();
      refreshAllDynamicUI();
      if (state.currentItem && state.exploreMode === 'reuse') {
        state.currentReusePair = getReusePairForItem(state.currentItem, true);
        renderExploreResult(state.currentItem, { keepCurrentReusePair: true });
      }
      closeModal();
      showToast('저장된 데이터가 모두 삭제되었어요.');
    });
  }

  function exportJsonBackup() {
    ensureMissionState();
    const payload = {
      app: '초록발자국',
      version: 2,
      exportedAt: new Date().toISOString(),
      records: state.records,
      favorites: state.favorites,
      missionState: state.missionState,
      reuseRotation: state.reuseRotation
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `green-footprint-backup-${getTodayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('백업 파일을 내려받았어요.');
  }

  function openRestoreConfirmModal() {
    openModal(`
      <div style="text-align:center;">
        <h3 style="font-size:1.08rem; margin-bottom:8px;">데이터를 복원할까요?</h3>
        <p class="small-muted" style="margin:0 0 14px;">현재 데이터가 백업 파일의 데이터로 바뀌어요.</p>
        <div class="btn-grid-2">
          <button class="btn btn-outline" id="import-cancel" type="button">취소</button>
          <button class="btn btn-primary" id="import-confirm" type="button">파일 선택하기</button>
        </div>
      </div>
    `);
    document.getElementById('import-cancel').addEventListener('click', closeModal);
    document.getElementById('import-confirm').addEventListener('click', () => {
      closeModal();
      document.getElementById('input-import-json').click();
    });
  }

  function importJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || (typeof parsed !== 'object')) {
          throw new Error('INVALID_FORMAT');
        }
        const list = Array.isArray(parsed) ? parsed : parsed.records;
        if (!Array.isArray(list)) {
          throw new Error('INVALID_FORMAT');
        }

        const validTypes = new Set(['search', 'recycle', 'reuse', 'mission']);
        const sanitizedRecords = list
          .filter((r) => r && typeof r.title === 'string' && validTypes.has(r.type))
          .map((r) => ({
            id: r.id || ('rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
            date: typeof r.date === 'string' ? r.date : getTodayStr(),
            timestamp: r.timestamp || new Date().toISOString(),
            type: r.type,
            itemId: r.itemId || null,
            missionId: r.missionId || null,
            title: r.title,
            material: r.material || '',
            quantity: Number(r.quantity) > 0 ? Number(r.quantity) : 1,
            weightG: typeof r.weightG === 'number' && r.weightG > 0 ? r.weightG : null,
            co2Saved: (r.type === 'recycle' && typeof r.co2Saved === 'number') ? r.co2Saved : null,
            note: typeof r.note === 'string' ? r.note : ''
          }));

        // Backward-compatible: v1 backup without favorites/missionState/reuseRotation
        let sanitizedFavs = [];
        if (!Array.isArray(parsed) && Array.isArray(parsed.favorites)) {
          const seenFavKeys = new Set();
          for (const f of parsed.favorites) {
            if (f && typeof f.itemId === 'string' && typeof f.ideaId === 'string' && typeof f.title === 'string') {
              const key = `${f.itemId}::${f.ideaId}`;
              if (!seenFavKeys.has(key)) {
                seenFavKeys.add(key);
                sanitizedFavs.push({
                  key,
                  itemId: f.itemId,
                  itemName: typeof f.itemName === 'string' ? f.itemName : '',
                  ideaId: f.ideaId,
                  title: f.title,
                  difficulty: typeof f.difficulty === 'string' ? f.difficulty : '',
                  materials: typeof f.materials === 'string' ? f.materials : '',
                  steps: Array.isArray(f.steps) ? f.steps.map(String) : [],
                  savedAt: f.savedAt || new Date().toISOString()
                });
              }
            }
          }
        }

        let restoredMissionState = null;
        if (!Array.isArray(parsed) && parsed.missionState && typeof parsed.missionState === 'object') {
          const ms = parsed.missionState;
          if (typeof ms.currentMissionId === 'string' && DAILY_MISSIONS.some((m) => m.id === ms.currentMissionId)) {
            restoredMissionState = {
              currentDate: typeof ms.currentDate === 'string' ? ms.currentDate : getTodayStr(),
              currentMissionId: ms.currentMissionId,
              lastCompletedMissionId: typeof ms.lastCompletedMissionId === 'string' ? ms.lastCompletedMissionId : null,
              queue: Array.isArray(ms.queue)
                ? ms.queue.filter((id) => DAILY_MISSIONS.some((m) => m.id === id))
                : []
            };
          }
        }

        let restoredRotation = {};
        if (!Array.isArray(parsed) && parsed.reuseRotation && typeof parsed.reuseRotation === 'object' && !Array.isArray(parsed.reuseRotation)) {
          for (const [itemId, val] of Object.entries(parsed.reuseRotation)) {
            if (val && typeof val === 'object') {
              restoredRotation[itemId] = {
                queue: Array.isArray(val.queue) ? val.queue.map(String) : undefined,
                currentPair: Array.isArray(val.currentPair) ? val.currentPair.map(String) : [],
                recentPairs: Array.isArray(val.recentPairs)
                  ? val.recentPairs.map((p) => (Array.isArray(p) ? p.map(String) : []))
                  : undefined,
                lastPair: Array.isArray(val.lastPair) ? val.lastPair.map(String) : [],
                seenIds: Array.isArray(val.seenIds) ? val.seenIds.map(String) : []
              };
            }
          }
        }

        // Apply atomically only after full validation succeeds
        state.records = sanitizedRecords;
        state.favorites = sanitizedFavs;
        state.reuseRotation = restoredRotation;
        state.animateLapStamp = null;
        if (restoredMissionState) {
          state.missionState = restoredMissionState;
        } else {
          state.missionState = null;
        }

        saveRecords();
        saveFavorites();
        saveReuseRotation();
        if (!restoredMissionState) localStorage.removeItem(MISSION_STATE_KEY);
        ensureMissionState();

        refreshAllDynamicUI();
        if (state.currentItem && state.exploreMode === 'reuse') {
          state.currentReusePair = getReusePairForItem(state.currentItem, false);
          renderExploreResult(state.currentItem, { keepCurrentReusePair: true });
        }
        showToast(`백업 파일에서 데이터 ${sanitizedRecords.length}건, 즐겨찾기 ${sanitizedFavs.length}건을 복원했어요.`);
      } catch (e) {
        showToast('손상되었거나 올바르지 않은 백업 파일이에요. 기존 데이터는 그대로 유지되었어요.');
      }
    };
    reader.readAsText(file);
  }

  function refreshAllDynamicUI() {
    renderHeaderPinePill();
    renderHomeView();
    if (state.currentView === 'mission') renderMissionView();
    renderRecordsView();
  }

  /* =========================================================
   * 9. INITIALIZATION & EVENT BINDINGS
   * ========================================================= */
  function init() {
    loadAllStorage();

    // Render persistent Earth character & mini icon
    document.getElementById('header-mini-earth').innerHTML = getMiniEarthSVG();
    document.getElementById('home-earth-illustration').innerHTML = getEarthCharacterSVG(215, 'happy');

    renderQuickChips();
    refreshAllDynamicUI();
    renderMissionView();
    renderRecordsView();

    // Restore active explore item across page refresh without advancing current 2 reuse cards
    try {
      const rawActive = localStorage.getItem(ACTIVE_EXPLORE_KEY);
      const savedActive = rawActive ? JSON.parse(rawActive) : null;
      if (savedActive && savedActive.itemId) {
        const savedItem = getItemById(savedActive.itemId);
        if (savedItem) {
          state.currentItem = savedItem;
          state.weightG = typeof savedItem.defaultWeightG === 'number' ? savedItem.defaultWeightG : null;
          document.getElementById('explore-search-input').value = savedItem.name;
          if (Array.isArray(savedItem.reuse) && savedItem.reuse.length > 0) {
            state.currentReusePair = getReusePairForItem(savedItem, false);
          } else {
            state.currentReusePair = [];
          }
          setExploreMode(savedActive.mode === 'reuse' ? 'reuse' : 'recycle');
          if (savedActive.view && savedActive.view !== 'home') {
            switchView(savedActive.view);
          }
        }
      }
    } catch (e) {
      console.error('탐색 상태 복원 실패:', e);
    }

    // Header & Home CTAs
    document.getElementById('brand-home-btn').addEventListener('click', () => switchView('home'));
    document.getElementById('header-pine-pill').addEventListener('click', () => switchView('records', { scrollTo: 'guardian-dashboard-section' }));
    document.getElementById('home-go-recycle').addEventListener('click', () => switchView('explore', { mode: 'recycle' }));
    document.getElementById('home-go-reuse').addEventListener('click', () => switchView('explore', { mode: 'reuse' }));
    document.getElementById('home-go-mission').addEventListener('click', () => switchView('mission'));
    document.getElementById('home-go-sdgs').addEventListener('click', () => switchView('sdgs'));

    // Bottom Navigation
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Side Drawer
    document.getElementById('open-drawer-btn').addEventListener('click', openDrawer);
    document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeModal();
      }
    });

    document.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => {
        const nav = link.dataset.nav;
        closeDrawer();
        switch (nav) {
          case 'home':
            switchView('home');
            break;
          case 'mission':
            switchView('mission');
            break;
          case 'explore-recycle':
            switchView('explore', { mode: 'recycle' });
            break;
          case 'explore-reuse':
            switchView('explore', { mode: 'reuse' });
            break;
          case 'records-list':
            switchView('records', { scrollTo: 'records-list-section' });
            break;
          case 'records-dashboard':
            switchView('records', { scrollTo: 'guardian-dashboard-section' });
            break;
          case 'sdgs-intro':
            switchView('sdgs', { scrollTo: 'sdgs-goals-section' });
            break;
          case 'sdgs-standards':
            switchView('sdgs', { scrollTo: 'standards-method-section' });
            break;
        }
      });
    });

    // Modal close
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target === document.getElementById('modal-backdrop')) closeModal();
    });

    // Today's Mission main button
    document.getElementById('mission-complete-btn').addEventListener('click', () => {
      completeMission(getCurrentMission());
    });

    // Explore Mode Tabs
    document.getElementById('mode-btn-recycle').addEventListener('click', () => setExploreMode('recycle'));
    document.getElementById('mode-btn-reuse').addEventListener('click', () => setExploreMode('reuse'));

    // Explore Search Input
    document.getElementById('explore-search-btn').addEventListener('click', handleSearchSubmit);
    document.getElementById('explore-search-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSearchSubmit();
    });
    document.getElementById('explore-search-input').addEventListener('input', clearValidationError);

    // Records Filters & Data Management
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.recordsFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderRecordsView();
      });
    });

    document.getElementById('btn-export-json').addEventListener('click', exportJsonBackup);
    document.getElementById('btn-import-json').addEventListener('click', openRestoreConfirmModal);
    document.getElementById('input-import-json').addEventListener('change', (e) => {
      importJsonBackup(e.target.files?.[0]);
      e.target.value = '';
    });
    document.getElementById('btn-reset-records').addEventListener('click', resetAllRecords);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
