// =============================================================================
// Furniture & Real-Brand Appliance Catalog + 3D Procedural Mesh Builders
// =============================================================================
window.createFurnitureCatalogModule = function(THREE, ctx) {
  const { steelMat, smokedMirrorMat, tvScreenTex, contactShadowTex, ledMeshes } = ctx;
  const CATALOG_CATEGORIES = [
    { id: 'all', name: '전체', icon: 'layout-grid', accent: 'text-blue-300' },
    { id: 'sofa', name: '소파·체어', icon: 'sofa', accent: 'text-sky-300' },
    { id: 'bed', name: '침대', icon: 'bed-double', accent: 'text-indigo-300' },
    { id: 'tv', name: 'TV·거실장', icon: 'tv', accent: 'text-cyan-300' },
    { id: 'table', name: '식탁·테이블', icon: 'utensils', accent: 'text-emerald-300' },
    { id: 'storage', name: '수납·화장대', icon: 'door-closed', accent: 'text-violet-300' },
    { id: 'desk', name: '책상·피아노', icon: 'laptop', accent: 'text-blue-300' },
    { id: 'kitchen_app', name: '주방가전', icon: 'refrigerator', accent: 'text-amber-300' },
    { id: 'life_app', name: '생활·공조가전', icon: 'snowflake', accent: 'text-amber-300' },
    { id: 'decor', name: '조명·러그·소품', icon: 'sparkles', accent: 'text-pink-300' }
  ];

  const FURNITURE_CATALOG = [
    // 소파·체어
    { type: 'sofa_l', name: 'L형 카우치 소파', cat: 'sofa', w: 2.95, d: 1.65, h: 0.78, color: '#394860', icon: 'sofa' },
    { type: 'sofa_4', name: '4인 일자 소파', cat: 'sofa', w: 2.80, d: 0.98, h: 0.80, color: '#d6cfc2', icon: 'sofa' },
    { type: 'sofa_corner', name: '코너형 대형 소파', cat: 'sofa', w: 3.10, d: 2.15, h: 0.80, color: '#787d85', icon: 'sofa' },
    { type: 'sofa_3', name: '3인 패브릭 소파', cat: 'sofa', w: 2.20, d: 0.92, h: 0.78, color: '#d6cfc2', icon: 'sofa' },
    { type: 'recliner', name: '1인 리클라이너', cat: 'sofa', w: 0.92, d: 0.96, h: 0.98, color: '#5c4b3c', icon: 'armchair' },
    { type: 'massage_chair', name: '안마의자 (기본)', cat: 'sofa', w: 0.80, d: 1.45, h: 1.16, color: '#3b3532', icon: 'armchair' },
    { type: 'ceragem_m6', shape: 'massage_chair', brand: '세라젬', name: '파우제 M6 안마의자', cat: 'sofa', w: 0.78, d: 1.135, h: 1.13, color: '#cfc7bc', icon: 'armchair' },
    { type: 'bodyfriend_falcon', shape: 'massage_chair', brand: '바디프랜드', name: '팔콘 S 안마의자', cat: 'sofa', w: 0.75, d: 1.56, h: 1.16, color: '#3b3836', icon: 'armchair' },
    { type: 'lounge_chair', name: '디자인 라운지체어', cat: 'sofa', w: 0.78, d: 0.76, h: 0.76, color: '#1d4ed8', icon: 'armchair' },
    { type: 'office_chair', name: '오피스/게이밍 체어', cat: 'sofa', w: 0.66, d: 0.66, h: 1.18, color: '#272a30', icon: 'armchair' },
    { type: 'bar_stool', name: '아일랜드 바 체어', cat: 'sofa', w: 0.42, d: 0.42, h: 0.88, color: '#475569', icon: 'armchair' },
    // 침대
    { type: 'bed_family', name: '라지킹/패밀리 침대', cat: 'bed', w: 2.20, d: 2.15, h: 1.08, color: '#5c5852', icon: 'bed-double' },
    { type: 'bed_king', name: '킹 호텔형 침대', cat: 'bed', w: 1.85, d: 2.15, h: 1.05, color: '#4d5159', icon: 'bed-double' },
    { type: 'bed_queen', name: '퀸 침대 (160×210)', cat: 'bed', w: 1.60, d: 2.10, h: 1.00, color: '#787d85', icon: 'bed-double' },
    { type: 'bed_single', name: '슈퍼싱글 침대', cat: 'bed', w: 1.15, d: 2.05, h: 0.95, color: '#284d85', icon: 'bed-single' },
    { type: 'baby_crib', name: '아기/유아 침대', cat: 'bed', w: 1.25, d: 0.72, h: 0.92, color: '#e8dcc8', icon: 'baby' },
    // TV·거실장
    { type: 'tv_65', name: '65인치 벽걸이 TV', cat: 'tv', w: 1.45, d: 0.08, h: 0.84, color: '#111827', icon: 'monitor' },
    { type: 'tv_wall', brand: '삼성', name: 'Neo QLED 75인치 TV', cat: 'tv', w: 1.676, d: 0.04, h: 0.96, color: '#111827', icon: 'monitor' },
    { type: 'lg_oled_77', shape: 'tv_wall', brand: 'LG', name: '올레드 evo 77인치 TV', cat: 'tv', w: 1.712, d: 0.05, h: 0.982, color: '#0f172a', icon: 'monitor' },
    { type: 'tv_85', brand: '삼성', name: 'Neo QLED 85인치 TV', cat: 'tv', w: 1.892, d: 0.04, h: 1.086, color: '#111827', icon: 'monitor' },
    { type: 'standbyme', brand: 'LG', name: '스탠바이미 2 (27")', cat: 'tv', w: 0.623, d: 0.398, h: 1.277, color: '#e5e3de', icon: 'tablet' },
    { type: 'tv_console', name: '플로팅 TV 거실장', cat: 'tv', w: 2.40, d: 0.42, h: 0.34, color: '#33363d', icon: 'tv' },
    // 식탁·테이블
    { type: 'dining_set', name: '6인 마블 식탁세트', cat: 'table', w: 1.75, d: 0.88, h: 0.75, color: '#f3f2ee', icon: 'utensils' },
    { type: 'dining_4', name: '4인 식탁세트', cat: 'table', w: 1.40, d: 0.80, h: 0.75, color: '#d6cfc2', icon: 'utensils' },
    { type: 'dining_round', name: '원형 4인 식탁세트', cat: 'table', w: 1.10, d: 1.10, h: 0.75, color: '#f3f2ee', icon: 'circle-dot' },
    { type: 'coffee_table', name: '유리 커피테이블', cat: 'table', w: 1.25, d: 0.72, h: 0.36, color: '#2b303a', icon: 'circle' },
    { type: 'round_table', name: '원형 소파테이블', cat: 'table', w: 0.85, d: 0.85, h: 0.38, color: '#c8b69e', icon: 'circle' },
    // 수납·화장대
    { type: 'wardrobe', name: '붙박이장/옷장', cat: 'storage', w: 1.60, d: 0.60, h: 2.12, color: '#ece9e2', icon: 'door-closed' },
    { type: 'dresser', name: '수납장 / 서랍장', cat: 'storage', w: 1.20, d: 0.45, h: 0.82, color: '#ece9e2', icon: 'archive' },
    { type: 'vanity', name: '화장대 & 거울', cat: 'storage', w: 1.10, d: 0.45, h: 1.42, color: '#f1f0ec', icon: 'sparkles' },
    { type: 'nightstand', name: '협탁 & 램프', cat: 'storage', w: 0.55, d: 0.42, h: 0.52, color: '#272a30', icon: 'lamp' },
    { type: 'bookshelf', name: '시스템 책장', cat: 'storage', w: 1.35, d: 0.36, h: 1.92, color: '#e2e5ea', icon: 'library' },
    { type: 'home_cafe', name: '홈카페장 / 렌지대', cat: 'storage', w: 1.20, d: 0.48, h: 0.92, color: '#f1f0ec', icon: 'coffee' },
    { type: 'hanger_rack', name: '행거 / 드레스랙', cat: 'storage', w: 1.20, d: 0.48, h: 1.72, color: '#272a30', icon: 'shirt' },
    { type: 'full_mirror', name: '전신 거울', cat: 'storage', w: 0.56, d: 0.36, h: 1.72, color: '#d4af6a', icon: 'rectangle-vertical' },
    // 책상·피아노
    { type: 'desk_l', name: 'ㄱ자 코너 책상', cat: 'desk', w: 1.60, d: 1.40, h: 0.75, color: '#e5e2dc', icon: 'laptop' },
    { type: 'desk', name: '책상 & 의자', cat: 'desk', w: 1.40, d: 0.65, h: 0.75, color: '#f1f0ec', icon: 'laptop' },
    { type: 'piano', name: '디지털 피아노', cat: 'desk', w: 1.38, d: 0.44, h: 0.84, color: '#272a30', icon: 'music' },
    // 주방가전 (실제 인기 브랜드 규격)
    { type: 'fridge_4door', brand: '삼성', name: '비스포크 AI 4도어 키친핏', cat: 'kitchen_app', w: 0.912, d: 0.697, h: 1.853, color: '#e3dfd8', icon: 'refrigerator' },
    { type: 'lg_dios_870', shape: 'fridge_4door', brand: 'LG', name: '디오스 오브제 4도어 870L', cat: 'kitchen_app', w: 0.914, d: 0.918, h: 1.860, color: '#d6d2cb', icon: 'refrigerator' },
    { type: 'kimchi_fridge', brand: '삼성', name: '비스포크 김치플러스 490L', cat: 'kitchen_app', w: 0.795, d: 0.787, h: 1.825, color: '#d4cfc7', icon: 'refrigerator' },
    { type: 'lg_kimchi_491', shape: 'kimchi_fridge', brand: 'LG', name: '디오스 김치톡톡 491L', cat: 'kitchen_app', w: 0.835, d: 0.838, h: 1.860, color: '#c8c4bc', icon: 'refrigerator' },
    { type: 'wine_cellar', brand: 'LG', name: '디오스 오브제 와인셀러', cat: 'kitchen_app', w: 0.56, d: 0.58, h: 1.25, color: '#1f2329', icon: 'wine' },
    // 생활·공조가전 (실제 인기·최신 브랜드 규격)
    { type: 'ac_stand', brand: 'LG', name: '휘센 오브제 타워 에어컨', cat: 'life_app', w: 0.380, d: 0.295, h: 1.915, color: '#f1f0ec', icon: 'snowflake' },
    { type: 'ss_ac_17', shape: 'ac_stand', brand: '삼성', name: '비스포크 AI 무풍갤러리 17평', cat: 'life_app', w: 0.415, d: 0.309, h: 1.830, color: '#ece9e2', icon: 'snowflake' },
    { type: 'ss_ac_25', shape: 'ac_stand', brand: '삼성', name: '비스포크 AI 무풍갤러리 25평', cat: 'life_app', w: 0.492, d: 0.356, h: 1.910, color: '#e6e3dc', icon: 'snowflake' },
    { type: 'washtower', brand: 'LG', name: '트롬 오브제 워시타워 25kg', cat: 'life_app', w: 0.700, d: 0.830, h: 1.890, color: '#d8d5cf', icon: 'disc-2' },
    { type: 'ss_grand_onebody', shape: 'washtower', brand: '삼성', name: '비스포크 그랑데 AI 원바디', cat: 'life_app', w: 0.686, d: 0.875, h: 1.890, color: '#3f444c', icon: 'disc-2' },
    { type: 'ss_ai_combo', shape: 'combo_washer', brand: '삼성', name: '비스포크 AI 콤보 25kg', cat: 'life_app', w: 0.686, d: 0.875, h: 1.110, color: '#475569', icon: 'disc-2' },
    { type: 'washer_single', shape: 'single_washer', brand: 'LG', name: '트롬 오브제 세탁기 25kg', cat: 'life_app', w: 0.700, d: 0.830, h: 0.990, color: '#e6e3dc', icon: 'disc-2' },
    { type: 'dryer_single', shape: 'single_washer', brand: 'LG', name: '트롬 오브제 건조기 21kg', cat: 'life_app', w: 0.700, d: 0.820, h: 0.990, color: '#d6d2cb', icon: 'disc-2' },
    { type: 'styler', brand: 'LG', name: '올 뉴 스타일러 5벌형', cat: 'life_app', w: 0.600, d: 0.620, h: 1.965, color: '#3b424c', icon: 'shirt' },
    { type: 'ss_airdresser', shape: 'styler', brand: '삼성', name: '비스포크 에어드레서 5벌형', cat: 'life_app', w: 0.595, d: 0.595, h: 1.960, color: '#c8c3ba', icon: 'shirt' },
    { type: 'robot_vac', brand: '로보락', name: 'S9 MaxV Ultra (도크)', cat: 'life_app', w: 0.409, d: 0.440, h: 0.470, color: '#f3f2ee', icon: 'bot' },
    { type: 'ss_ai_steam', shape: 'robot_vac', brand: '삼성', name: '비스포크 AI 스팀 (스테이션)', cat: 'life_app', w: 0.444, d: 0.510, h: 0.520, color: '#e6e3dc', icon: 'bot' },
    { type: 'air_purifier', brand: 'LG', name: '퓨리케어 360° AI+ 100㎡', cat: 'life_app', w: 0.376, d: 0.376, h: 1.073, color: '#f3f2ee', icon: 'wind' },
    { type: 'ss_cube_air', shape: 'cube_purifier', brand: '삼성', name: '비스포크 큐브 Air 106㎡', cat: 'life_app', w: 0.380, d: 0.406, h: 0.876, color: '#e5e2dc', icon: 'wind' },
    { type: 'dehumidifier', brand: 'LG', name: '휘센 오브제 제습기', cat: 'life_app', w: 0.36, d: 0.28, h: 0.62, color: '#e8e6e1', icon: 'droplets' },
    // 조명·러그·소품
    { type: 'rug_rect', name: '직사각 러그', cat: 'decor', w: 2.40, d: 1.75, h: 0.02, color: '#787d85', icon: 'square' },
    { type: 'rug_round', name: '원형 포인트 러그', cat: 'decor', w: 1.50, d: 1.50, h: 0.02, color: '#1e40af', icon: 'disc' },
    { type: 'floor_lamp', name: '플로어 스탠드', cat: 'decor', w: 0.38, d: 0.38, h: 1.62, color: '#fbbf24', icon: 'lamp-floor' },
    { type: 'plant', name: '대형 실내 화분', cat: 'decor', w: 0.48, d: 0.48, h: 1.25, color: '#3f7048', icon: 'flower-2' },
    { type: 'custom_box', name: '직접크기 가구(박스)', cat: 'decor', w: 1.00, d: 0.60, h: 0.80, color: '#9a7b56', icon: 'box' }
  ];

  const ITEM_COLORS = [
    '#394860', '#1d4ed8', '#f3f2ee', '#d6cfc2',
    '#787d85', '#272a30', '#9a7b56', '#3f7048'
  ];

  function buildFurnitureMesh(spec, primaryHex) {
    const g = new THREE.Group();
    const mainMat = new THREE.MeshStandardMaterial({ color: primaryHex, roughness: 0.68, metalness: 0.06 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.45, metalness: 0.3 });
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xf6f5f2, roughness: 0.7 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.75 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.75 });

    const part = (w, h, d, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
      return m;
    };

    const { w, d, h } = spec;
    const type = spec.shape || spec.type;
    if (type === 'sofa_l') {
      // Base seat + chaise lounge on right
      part(w, 0.36, 0.92, 0, 0.22, -d / 2 + 0.46, mainMat);
      part(0.95, 0.36, d - 0.92, w / 2 - 0.475, 0.22, 0.46, mainMat);
      // Backrest & armrests
      part(w, 0.46, 0.20, 0, 0.55, -d / 2 + 0.10, mainMat);
      part(0.18, 0.32, 0.92, -w / 2 + 0.09, 0.46, -d / 2 + 0.46, mainMat);
      // Cushions (model house style)
      const cColors = [0x475569, 0xd1d5db, 0x94a3b8, 0xca8a04];
      cColors.forEach((col, i) => {
        const c = part(0.40, 0.34, 0.14, -0.95 + i * 0.62, 0.55, -d / 2 + 0.30, new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 }));
        c.rotation.x = -0.18;
      });
    } else if (type === 'sofa_3' || type === 'sofa_4') {
      part(w, 0.36, d, 0, 0.22, 0, mainMat);
      part(w, 0.46, 0.20, 0, 0.56, -d / 2 + 0.10, mainMat);
      part(0.16, 0.32, d, -w / 2 + 0.08, 0.46, 0, mainMat);
      part(0.16, 0.32, d, w / 2 - 0.08, 0.46, 0, mainMat);
      const seatCount = type === 'sofa_4' ? 4 : 3;
      for (let i = 1; i < seatCount; i++) {
        part(0.015, 0.14, d - 0.22, -w / 2 + (w * i) / seatCount, 0.35, 0.08, darkMat);
      }
    } else if (type === 'sofa_corner') {
      // True L-shaped corner sofa with wrap-around backrest
      part(w, 0.36, 0.94, 0, 0.22, -d / 2 + 0.47, mainMat);
      part(0.94, 0.36, d - 0.94, w / 2 - 0.47, 0.22, 0.47, mainMat);
      part(w, 0.46, 0.20, 0, 0.56, -d / 2 + 0.10, mainMat);
      part(0.20, 0.46, d, w / 2 - 0.10, 0.56, 0, mainMat);
      part(0.18, 0.32, 0.94, -w / 2 + 0.09, 0.46, -d / 2 + 0.47, mainMat);
      part(0.94, 0.32, 0.18, w / 2 - 0.47, 0.46, d / 2 - 0.09, mainMat);
    } else if (type === 'recliner') {
      part(w, 0.38, d * 0.72, 0, 0.24, 0.06, mainMat);
      const back = part(w - 0.18, 0.62, 0.22, 0, 0.68, -d / 2 + 0.16, mainMat);
      back.rotation.x = -0.18;
      part(0.16, 0.46, d * 0.82, -w / 2 + 0.08, 0.38, 0, mainMat);
      part(0.16, 0.46, d * 0.82, w / 2 - 0.08, 0.38, 0, mainMat);
    } else if (type === 'massage_chair') {
      part(w, 0.46, d * 0.78, 0, 0.28, 0.08, mainMat);
      const shell = part(w - 0.08, 0.82, 0.28, 0, 0.74, -d / 2 + 0.24, mainMat);
      shell.rotation.x = -0.26;
      part(0.14, 0.56, d * 0.72, -w / 2 + 0.07, 0.50, 0.02, darkMat);
      part(0.14, 0.56, d * 0.72, w / 2 - 0.07, 0.50, 0.02, darkMat);
      part(w - 0.24, 0.32, 0.30, 0, 0.22, d / 2 - 0.16, darkMat); // Footrest
    } else if (type === 'round_table') {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.035, 32), mainMat);
      top.position.set(0, h - 0.018, 0);
      top.castShadow = true;
      g.add(top);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, h - 0.035, 20), darkMat);
      ped.position.set(0, (h - 0.035) / 2, 0);
      g.add(ped);
    } else if (type === 'coffee_table') {
      // Sculptural base + smoked glass oval top
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, h - 0.04, 24), mainMat);
      base.position.set(0, (h - 0.04) / 2, 0);
      base.castShadow = true;
      g.add(base);
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 0.03, 32),
        new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.65, roughness: 0.1, metalness: 0.3 })
      );
      top.scale.set(w, 1, d);
      top.position.set(0, h - 0.015, 0);
      top.castShadow = true;
      g.add(top);
    } else if (type === 'tv_console') {
      // Floating dark marble console with warm under-LED
      part(w, h - 0.08, d, 0, 0.12 + (h - 0.08) / 2, 0, mainMat);
      const led = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.02, 0.05), new THREE.MeshBasicMaterial({ color: 0xffd996 }));
      led.position.set(0, 0.09, d / 2 - 0.08);
      g.add(led);
      ledMeshes.push(led);
    } else if (type === 'tv_wall' || type === 'tv_65' || type === 'tv_85') {
      part(w, h, d, 0, 1.38, 0, mainMat);
      part(w - 0.06, h - 0.06, 0.02, 0, 1.38, d / 2 + 0.005, new THREE.MeshStandardMaterial({ map: tvScreenTex, emissive: 0x1e3a5f, emissiveIntensity: 0.25, roughness: 0.12, metalness: 0.2 }));
    } else if (type === 'standbyme') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.05, 24), mainMat);
      base.position.set(0, 0.025, 0);
      g.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.02, 12), mainMat);
      pole.position.set(0, 0.54, 0);
      g.add(pole);
      part(w, 0.38, 0.035, 0, 1.12, 0.03, mainMat);
      part(w - 0.04, 0.34, 0.015, 0, 1.12, 0.052, new THREE.MeshStandardMaterial({ map: tvScreenTex, roughness: 0.15 }));
    } else if (type === 'bed_king' || type === 'bed_family' || type === 'bed_queen' || type === 'bed_single') {
      // Upholstered frame + under-bed LED
      part(w, 0.24, d, 0, 0.16, 0, mainMat);
      const led = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.02, d - 0.1), new THREE.MeshBasicMaterial({ color: 0xffd996 }));
      led.position.set(0, 0.03, 0);
      g.add(led);
      ledMeshes.push(led);
      // Headboard
      part(w + 0.04, h, 0.12, 0, h / 2, -d / 2 + 0.06, mainMat);
      // Mattress + White duvet + Throw blanket
      part(w - 0.08, 0.22, d - 0.16, 0, 0.39, 0.04, lightMat);
      part(w - 0.05, 0.23, d * 0.38, 0, 0.40, d * 0.24, accentMat);
      // Pillows
      if (type === 'bed_king' || type === 'bed_family' || type === 'bed_queen') {
        const pxOff = type === 'bed_family' ? 0.52 : (type === 'bed_king' ? 0.40 : 0.34);
        part(0.58, 0.16, 0.38, -pxOff, 0.56, -d / 2 + 0.34, lightMat);
        part(0.58, 0.16, 0.38, pxOff, 0.56, -d / 2 + 0.34, lightMat);
        part(0.34, 0.22, 0.18, -pxOff * 0.8, 0.60, -d / 2 + 0.56, accentMat);
        part(0.34, 0.22, 0.18, pxOff * 0.8, 0.60, -d / 2 + 0.56, accentMat);
      } else {
        part(0.64, 0.16, 0.38, 0, 0.56, -d / 2 + 0.34, lightMat);
        part(0.34, 0.20, 0.16, 0.15, 0.59, -d / 2 + 0.55, accentMat);
      }
    } else if (type === 'baby_crib') {
      part(w - 0.06, 0.12, d - 0.06, 0, 0.36, 0, lightMat);
      // 4 corner posts + top rails + vertical safety slats
      [[-w / 2 + 0.03, -d / 2 + 0.03], [w / 2 - 0.03, -d / 2 + 0.03], [-w / 2 + 0.03, d / 2 - 0.03], [w / 2 - 0.03, d / 2 - 0.03]].forEach(([cx, cz]) => {
        part(0.045, h, 0.045, cx, h / 2, cz, mainMat);
      });
      part(w, 0.04, 0.04, 0, h - 0.02, -d / 2 + 0.03, mainMat);
      part(w, 0.04, 0.04, 0, h - 0.02, d / 2 - 0.03, mainMat);
      part(0.04, 0.04, d, -w / 2 + 0.03, h - 0.02, 0, mainMat);
      part(0.04, 0.04, d, w / 2 - 0.03, h - 0.02, 0, mainMat);
      for (let i = -4; i <= 4; i++) {
        part(0.018, 0.54, 0.018, i * 0.12, 0.62, d / 2 - 0.03, mainMat);
        part(0.018, 0.54, 0.018, i * 0.12, 0.62, -d / 2 + 0.03, mainMat);
      }
    } else if (type === 'vanity') {
      part(w, 0.16, d, 0, 0.68, 0, mainMat);
      [[-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, -d / 2 + 0.05], [-w / 2 + 0.05, d / 2 - 0.05], [w / 2 - 0.05, d / 2 - 0.05]].forEach(([lx, lz]) => {
        part(0.035, 0.62, 0.035, lx, 0.31, lz, goldMat);
      });
      const mir = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 28), smokedMirrorMat);
      mir.rotation.x = Math.PI / 2;
      mir.position.set(0, 1.12, -d / 2 + 0.06);
      g.add(mir);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.44, 18), lightMat);
      st.position.set(0, 0.22, d / 2 + 0.18);
      g.add(st);
    } else if (type === 'hanger_rack') {
      part(w, 0.04, d, 0, 0.08, 0, mainMat);
      part(0.03, h, 0.03, -w / 2 + 0.04, h / 2, 0, mainMat);
      part(0.03, h, 0.03, w / 2 - 0.04, h / 2, 0, mainMat);
      part(w, 0.03, 0.03, 0, h - 0.04, 0, goldMat);
      // Subtle hanging garments
      [-0.36, -0.18, 0, 0.18, 0.36].forEach((gx, idx) => {
        part(0.10, 0.85, 0.36, gx, 1.16, 0, idx % 2 === 0 ? lightMat : accentMat);
      });
    } else if (type === 'full_mirror') {
      part(w, h, 0.04, 0, h / 2, 0, mainMat);
      part(w - 0.05, h - 0.05, 0.02, 0, h / 2, 0.022, smokedMirrorMat);
      const prop = part(0.04, 1.1, 0.04, 0, 0.55, -0.18, darkMat);
      prop.rotation.x = 0.24;
    } else if (type === 'nightstand') {
      part(w, 0.24, d, 0, 0.28, 0, mainMat);
      // Table lamp
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffd27d, emissiveIntensity: 0.65, roughness: 0.2 })
      );
      globe.position.set(0, 0.52, 0);
      g.add(globe);
    } else if (type === 'wardrobe') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      const doors = Math.max(2, Math.round(w / 0.5));
      for (let i = 1; i < doors; i++) {
        part(0.012, h - 0.04, 0.015, -w / 2 + (w * i) / doors, h / 2, d / 2 + 0.005, darkMat);
      }
    } else if (type === 'dresser') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      for (let r = 0; r < 3; r++) {
        part(w - 0.06, 0.015, 0.015, 0, 0.22 + r * 0.24, d / 2 + 0.005, darkMat);
        part(0.16, 0.018, 0.025, 0, 0.14 + r * 0.24, d / 2 + 0.012, goldMat);
      }
    } else if (type === 'styler') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.04, h - 0.06, 0.02, 0, h / 2, d / 2 + 0.006, smokedMirrorMat);
      part(0.02, 0.45, 0.03, w / 2 - 0.06, 1.05, d / 2 + 0.02, goldMat);
    } else if (type === 'piano') {
      part(w, 0.16, d, 0, 0.72, 0, mainMat);
      part(w - 0.12, 0.03, 0.14, 0, 0.78, d / 2 - 0.09, lightMat);
      part(0.05, 0.68, d - 0.06, -w / 2 + 0.04, 0.34, 0, mainMat);
      part(0.05, 0.68, d - 0.06, w / 2 - 0.04, 0.34, 0, mainMat);
      part(0.58, 0.08, 0.32, 0, 0.46, d / 2 + 0.28, darkMat);
      part(0.04, 0.44, 0.04, -0.24, 0.22, d / 2 + 0.28, darkMat);
      part(0.04, 0.44, 0.04, 0.24, 0.22, d / 2 + 0.28, darkMat);
    } else if (type === 'air_purifier') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, h, 24), mainMat);
      body.position.set(0, h / 2, 0);
      body.castShadow = true;
      g.add(body);
      const topVent = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 - 0.02, w / 2 - 0.02, 0.02, 24), darkMat);
      topVent.position.set(0, h + 0.005, 0);
      g.add(topVent);
    } else if (type === 'ac_stand') {
      // Sleek Korean tower stand AC with dual circular wind vents
      part(w, h, d, 0, h / 2, 0, mainMat);
      [1.46, 1.14].forEach((vy) => {
        const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 22), darkMat);
        vent.rotation.x = Math.PI / 2;
        vent.position.set(0, vy, d / 2 + 0.005);
        g.add(vent);
      });
    } else if (type === 'fridge_4door' || type === 'kimchi_fridge') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.02, 0.015, 0.015, 0, h * 0.54, d / 2 + 0.005, darkMat);
      if (type === 'fridge_4door') {
        part(0.015, h - 0.04, 0.015, 0, h / 2, d / 2 + 0.005, darkMat);
      } else {
        part(w - 0.02, 0.015, 0.015, 0, h * 0.28, d / 2 + 0.005, darkMat);
      }
    } else if (type === 'wine_cellar') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.08, h - 0.12, 0.02, 0, h / 2, d / 2 + 0.005, smokedMirrorMat);
      for (let s = 0; s < 5; s++) {
        part(w - 0.14, 0.02, 0.02, 0, 0.24 + s * 0.19, d / 2 + 0.012, goldMat);
      }
    } else if (type === 'washtower') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      [0.52, 1.34].forEach((dy) => {
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), smokedMirrorMat);
        drum.rotation.x = Math.PI / 2;
        drum.position.set(0, dy, d / 2 + 0.01);
        g.add(drum);
      });
    } else if (type === 'combo_washer') {
      // Samsung Bespoke AI Combo all-in-one washer-dryer with top LCD & large drum
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.14, 0.11, 0.02, 0, h - 0.11, d / 2 + 0.008, darkMat); // Top 7" AI LCD panel
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 28), smokedMirrorMat);
      drum.rotation.x = Math.PI / 2;
      drum.position.set(0, 0.52, d / 2 + 0.01);
      g.add(drum);
    } else if (type === 'single_washer') {
      // Individual front-load washer or dryer (for standalone or side-by-side placement)
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.10, 0.10, 0.02, 0, h - 0.09, d / 2 + 0.008, darkMat);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 26), smokedMirrorMat);
      drum.rotation.x = Math.PI / 2;
      drum.position.set(0, h * 0.48, d / 2 + 0.01);
      g.add(drum);
    } else if (type === 'cube_purifier') {
      // Samsung Bespoke Cube Air dual stacked square tower
      part(w, h * 0.48, d, 0, h * 0.24, 0, mainMat);
      part(w, h * 0.48, d, 0, h * 0.74, 0, mainMat);
      part(w - 0.04, 0.02, d - 0.04, 0, h * 0.49, 0, darkMat);
      part(w - 0.06, 0.02, d - 0.06, 0, h + 0.005, 0, darkMat);
    } else if (type === 'robot_vac') {
      part(w * 0.72, h, d * 0.45, 0, h / 2, -d / 4, mainMat); // Clean station tower
      const vac = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 24), darkMat);
      vac.position.set(0, 0.045, d / 4 - 0.02);
      vac.castShadow = true;
      g.add(vac);
    } else if (type === 'dehumidifier') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w - 0.06, 0.02, d - 0.08, 0, h + 0.005, 0, darkMat);
    } else if (type === 'dining_round') {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.04, 32), mainMat);
      top.position.set(0, h - 0.02, 0);
      top.castShadow = true;
      g.add(top);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, h - 0.04, 20), darkMat);
      ped.position.set(0, (h - 0.04) / 2, 0);
      g.add(ped);
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((ang) => {
        const r = w / 2 + 0.22;
        const cx = Math.cos(ang) * r, cz = Math.sin(ang) * r;
        const cg = new THREE.Group();
        cg.position.set(cx, 0, cz);
        cg.rotation.y = -ang + Math.PI / 2;
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.40), darkMat);
        s.position.set(0, 0.44, 0); cg.add(s);
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.05), darkMat);
        b.position.set(0, 0.64, 0.18); cg.add(b);
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 10), darkMat);
        l.position.set(0, 0.22, 0); cg.add(l);
        g.add(cg);
      });
    } else if (type === 'bar_stool') {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 20), mainMat);
      seat.position.set(0, 0.68, 0); g.add(seat);
      part(0.34, 0.18, 0.04, 0, 0.78, -0.17, mainMat);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.66, 12), darkMat);
      leg.position.set(0, 0.33, 0); g.add(leg);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.025, 20), darkMat);
      foot.position.set(0, 0.015, 0); g.add(foot);
    } else if (type === 'home_cafe') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      part(w + 0.02, 0.03, d + 0.02, 0, h + 0.01, 0, lightMat);
      part(0.44, 0.26, 0.32, -0.26, h + 0.15, 0, darkMat); // Microwave/Oven
      part(0.22, 0.30, 0.26, 0.32, h + 0.17, 0, goldMat);  // Coffee machine
    } else if (type === 'desk_l') {
      // L-shaped corner desk with dual monitors
      part(w, 0.045, 0.65, 0, h - 0.02, -d / 2 + 0.325, mainMat);
      part(0.65, 0.045, d - 0.65, w / 2 - 0.325, h - 0.02, 0.325, mainMat);
      part(0.05, h - 0.04, 0.58, -w / 2 + 0.05, (h - 0.04) / 2, -d / 2 + 0.325, darkMat);
      part(0.58, h - 0.04, 0.05, w / 2 - 0.325, (h - 0.04) / 2, d / 2 - 0.05, darkMat);
      part(0.54, 0.34, 0.03, -0.26, h + 0.24, -d / 2 + 0.18, darkMat);
      part(0.54, 0.34, 0.03, 0.34, h + 0.24, -d / 2 + 0.20, darkMat);
    } else if (type === 'office_chair') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.05, 16), darkMat);
      base.position.set(0, 0.05, 0); g.add(base);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 10), darkMat);
      stem.position.set(0, 0.26, 0); g.add(stem);
      part(0.48, 0.08, 0.46, 0, 0.48, 0, mainMat);
      part(0.46, 0.66, 0.07, 0, 0.84, -0.21, mainMat);
      part(0.05, 0.22, 0.34, -0.26, 0.60, 0, darkMat);
      part(0.05, 0.22, 0.34, 0.26, 0.60, 0, darkMat);
    } else if (type === 'custom_box') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.004, h + 0.004, d + 0.004)), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }));
      edges.position.set(0, h / 2, 0);
      g.add(edges);
    } else if (type === 'dining_set' || type === 'dining_4') {
      // Marble/Wood top + dark legs
      part(w, 0.04, d, 0, h - 0.02, 0, mainMat);
      [[-w / 2 + 0.08, -d / 2 + 0.08], [w / 2 - 0.08, -d / 2 + 0.08], [-w / 2 + 0.08, d / 2 - 0.08], [w / 2 - 0.08, d / 2 - 0.08]].forEach(([lx, lz]) => {
        part(0.05, h - 0.04, 0.05, lx, (h - 0.04) / 2, lz, darkMat);
      });
      const chairXs = type === 'dining_4' ? [-0.34, 0.34] : [-0.46, 0.46];
      chairXs.forEach((cx) => {
        [-d / 2 - 0.18, d / 2 + 0.18].forEach((cz) => {
          const dir = cz > 0 ? 1 : -1;
          part(0.44, 0.05, 0.42, cx, 0.44, cz, darkMat);
          part(0.44, 0.40, 0.05, cx, 0.64, cz + dir * 0.19, darkMat);
          part(0.04, 0.44, 0.04, cx - 0.18, 0.22, cz - 0.16, darkMat);
          part(0.04, 0.44, 0.04, cx + 0.18, 0.22, cz - 0.16, darkMat);
          part(0.04, 0.44, 0.04, cx - 0.18, 0.22, cz + 0.16, darkMat);
          part(0.04, 0.44, 0.04, cx + 0.18, 0.22, cz + 0.16, darkMat);
        });
      });
    } else if (type === 'desk') {
      part(w, 0.045, d, 0, h - 0.02, 0, mainMat);
      part(0.05, h - 0.04, d - 0.08, -w / 2 + 0.05, (h - 0.04) / 2, 0, darkMat);
      part(0.05, h - 0.04, d - 0.08, w / 2 - 0.05, (h - 0.04) / 2, 0, darkMat);
      // Monitor on desk
      part(0.56, 0.36, 0.03, 0, h + 0.26, -d / 2 + 0.18, darkMat);
      part(0.14, 0.10, 0.12, 0, h + 0.05, -d / 2 + 0.18, steelMat);
    } else if (type === 'lounge_chair') {
      // Iconic sculptural tubular chair (matching 침실1 & 알파룸 video!)
      part(w * 0.72, 0.16, d * 0.68, 0, 0.42, 0.04, mainMat);
      part(w * 0.74, 0.38, 0.14, 0, 0.62, -d * 0.28, mainMat);
      [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.44, 14), mainMat);
        leg.position.set(lx, 0.22, lz);
        leg.castShadow = true;
        g.add(leg);
      });
    } else if (type === 'bookshelf') {
      part(w, h, d, 0, h / 2, 0, mainMat);
      for (let s = 0; s < 4; s++) {
        part(w - 0.08, 0.34, d - 0.06, 0, 0.28 + s * 0.44, 0.04, darkMat);
      }
    } else if (type === 'rug_rect') {
      part(w, 0.015, d, 0, 0.008, 0, mainMat);
    } else if (type === 'rug_round') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.015, 36), mainMat);
      m.position.set(0, 0.008, 0);
      m.receiveShadow = true;
      g.add(m);
    } else if (type === 'floor_lamp') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), darkMat);
      base.position.set(0, 0.02, 0);
      g.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, h - 0.2, 12), darkMat);
      pole.position.set(0, (h - 0.2) / 2, 0);
      g.add(pole);
      const orb1 = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0xfff8e7, emissive: mainMat.color, emissiveIntensity: 0.7 })
      );
      orb1.position.set(0.08, h - 0.25, 0);
      g.add(orb1);
      const orb2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.10, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xfff8e7, emissive: mainMat.color, emissiveIntensity: 0.65 })
      );
      orb2.position.set(-0.08, h - 0.08, 0);
      g.add(orb2);
    } else if (type === 'plant') {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.38, 18), darkMat);
      pot.position.set(0, 0.19, 0);
      pot.castShadow = true;
      g.add(pot);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.65, 10), new THREE.MeshStandardMaterial({ color: 0x6b4f35 }));
      trunk.position.set(0, 0.56, 0);
      g.add(trunk);
      const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), mainMat);
      foliage.position.set(0, 0.96, 0);
      foliage.castShadow = true;
      g.add(foliage);
    }

    // Soft floor contact shadow (Ambient Occlusion decal) under furniture for photoreal grounding
    if (type !== 'rug_rect' && type !== 'rug_round' && type !== 'tv_wall') {
      const aoMat = new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      });
      const aoPlane = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.24, d * 1.24), aoMat);
      aoPlane.rotation.x = -Math.PI / 2;
      aoPlane.position.y = 0.004;
      g.add(aoPlane);
    }

    // Store primary material ref for instant recoloring
    g.userData.mainMat = mainMat;
    return g;
  }

  return { CATALOG_CATEGORIES, FURNITURE_CATALOG, ITEM_COLORS, buildFurnitureMesh };
};