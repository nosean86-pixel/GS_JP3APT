// =============================================================================
// 제일풍경채 검단Ⅳ (인천 검단신도시 AA22BL) 전 타입 확장형 3D 건축 데이터
// Grounded in PDF A-202(84A), A-204(84B), A-206(84C), A-208(110A), A-210(110B)
// + Official jeil-gd4.co.kr Expanded Floorplans (img1_1 ~ img1_5)
// =============================================================================
window.UNIT_TYPES = {
  // ---------------------------------------------------------------------------
  // 1. 84A㎡ 확장형 (481세대 · 4Bay 판상형 · 14.65m × 10.685m)
  // ---------------------------------------------------------------------------
  '84A': {
    id: '84A',
    label: '84A',
    title: '84A㎡ 확장형',
    subtitle: '제일풍경채 검단Ⅳ 84A㎡ 확장형 · 4Bay 판상형 · 14.65m × 10.69m (481세대)',
    badge: '4Bay · 481세대',
    cx: 7.325,
    cz: 5.63,
    ceilH: 2.30,
    overviewCam: { pos: [0.0, 0.5, 0.4], r: 15.8, th: 0.28, ph: 0.92 },
    fpStart: [6.2, 8.9],
    bounds: [0.15, 0.70, 14.50, 10.55],
    specCards: [
      { label: '전용 / 공급면적', value: '84.93 / 110.09㎡', accent: true },
      { label: '남측 전체 폭', value: '14,650 mm', accent: true },
      { label: '서측 전체 깊이', value: '10,685 mm', accent: false },
      { label: '천장고 (일반/욕실)', value: '2,300 / 2,170 mm', accent: false }
    ],
    floors: [
      { x1: 0.0, z1: 5.40, x2: 3.845, z2: 9.775, mat: 'main' },     // 안방 (확장 통합)
      { x1: 0.0, z1: 1.91, x2: 1.91, z2: 5.40, mat: 'main' },       // 드레스룸 & 파우더장
      { x1: 3.845, z1: 1.15, x2: 8.565, z2: 10.685, mat: 'main' },  // 거실 + 주방/식당
      { x1: 7.985, z1: 0.58, x2: 10.89, z2: 3.59, mat: 'main' },    // 알파룸
      { x1: 8.565, z1: 3.59, x2: 10.10, z2: 5.40, mat: 'main' },    // 주방 팬트리1
      { x1: 8.565, z1: 5.40, x2: 12.90, z2: 6.785, mat: 'main' },   // 복도
      { x1: 8.565, z1: 6.785, x2: 14.65, z2: 10.685, mat: 'main' }, // 침실2 + 침실1
      { x1: 0.0, z1: 0.58, x2: 1.91, z2: 1.91, mat: 'tile', y: -0.02 },
      { x1: 1.91, z1: 0.58, x2: 3.735, z2: 2.875, mat: 'tile', y: -0.02 },
      { x1: 3.735, z1: 0.58, x2: 5.35, z2: 2.40, mat: 'tile', y: -0.02 },
      { x1: 1.91, z1: 2.875, x2: 3.735, z2: 5.40, mat: 'bath', y: -0.04 },
      { x1: 10.10, z1: 3.59, x2: 12.90, z2: 5.40, mat: 'entry', y: -0.02 },
      { x1: 12.90, z1: 4.26, x2: 14.65, z2: 6.785, mat: 'bath', y: -0.04 }
    ],
    walls: [
      // Perimeter
      { x1: 0.0, z1: 0.58, x2: 0.0, z2: 9.775, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 9.775, x2: 3.845, z2: 9.775, t: 0.20, mat: 'ext', openings: [{ offset: 0.82, width: 2.22, sill: 0.18, height: 2.02, type: 'window', railing: true }] },
      { x1: 3.845, z1: 9.775, x2: 3.845, z2: 10.685, t: 0.20, mat: 'ext' },
      { x1: 3.845, z1: 10.685, x2: 8.565, z2: 10.685, t: 0.20, mat: 'ext', openings: [{ offset: 0.60, width: 3.52, sill: 0.12, height: 2.08, type: 'window', railing: true }] },
      { x1: 8.565, z1: 10.685, x2: 11.445, z2: 10.685, t: 0.20, mat: 'ext', openings: [{ offset: 0.55, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 11.445, z1: 10.685, x2: 14.65, z2: 10.685, t: 0.20, mat: 'ext', openings: [{ offset: 0.66, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 14.65, z1: 4.26, x2: 14.65, z2: 10.685, t: 0.20, mat: 'ext' },
      { x1: 12.90, z1: 4.26, x2: 14.65, z2: 4.26, t: 0.18, mat: 'ext' },
      { x1: 12.90, z1: 3.59, x2: 12.90, z2: 4.26, t: 0.18, mat: 'ext' },
      { x1: 10.89, z1: 3.59, x2: 12.90, z2: 3.59, t: 0.20, mat: 'ext', openings: [{ offset: 0.12, width: 1.12, sill: 0, height: 2.15, type: 'door', swing: 1 }] },
      { x1: 10.89, z1: 0.58, x2: 10.89, z2: 3.59, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 0.58, x2: 1.91, z2: 0.58, t: 0.20, mat: 'ext', openings: [{ offset: 0.48, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 1.91, z1: 0.58, x2: 3.735, z2: 0.58, t: 0.20, mat: 'ext', openings: [{ offset: 0.40, width: 1.02, sill: 0.30, height: 1.75, type: 'window' }] },
      { x1: 3.735, z1: 0.58, x2: 5.35, z2: 0.58, t: 0.20, mat: 'ext', openings: [{ offset: 0.35, width: 0.85, sill: 1.05, height: 0.80, type: 'window' }] },
      { x1: 5.35, z1: 0.58, x2: 5.35, z2: 1.15, t: 0.18, mat: 'ext' },
      { x1: 5.35, z1: 1.15, x2: 7.985, z2: 1.15, t: 0.20, mat: 'ext', openings: [{ offset: 0.55, width: 1.50, sill: 1.05, height: 0.65, type: 'window' }] },
      { x1: 7.985, z1: 0.58, x2: 7.985, z2: 1.15, t: 0.18, mat: 'ext' },
      { x1: 7.985, z1: 0.58, x2: 10.89, z2: 0.58, t: 0.20, mat: 'ext', openings: [{ offset: 0.82, width: 1.22, sill: 0.90, height: 1.10, type: 'window' }] },
      // Interior
      { x1: 3.845, z1: 5.40, x2: 3.845, z2: 9.775, t: 0.16, openings: [{ offset: 0.15, width: 0.95, sill: 0, height: 2.12, type: 'door', swing: -1 }] },
      { x1: 3.735, z1: 0.58, x2: 3.735, z2: 5.40, t: 0.14, openings: [{ offset: 0.95, width: 0.80, sill: 0, height: 2.05, type: 'door', swing: -1 }] },
      { x1: 0.0, z1: 1.91, x2: 1.91, z2: 1.91, t: 0.14, openings: [{ offset: 0.52, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: -1 }] },
      { x1: 1.91, z1: 0.58, x2: 1.91, z2: 2.875, t: 0.14 },
      { x1: 1.91, z1: 2.875, x2: 3.735, z2: 2.875, t: 0.14 },
      { x1: 1.91, z1: 2.875, x2: 1.91, z2: 5.40, t: 0.12, openings: [{ offset: 1.55, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] },
      { x1: 1.91, z1: 5.40, x2: 3.845, z2: 5.40, t: 0.14 },
      { x1: 0.0, z1: 5.40, x2: 1.91, z2: 5.40, t: 0.12, openings: [{ offset: 0.30, width: 1.32, sill: 0, height: 2.15, type: 'arch' }] },
      { x1: 3.735, z1: 2.40, x2: 5.35, z2: 2.40, t: 0.12 },
      { x1: 5.35, z1: 1.15, x2: 5.35, z2: 2.40, t: 0.12, openings: [{ offset: 0.25, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1, hinge: 'end' }] },
      { x1: 3.735, z1: 2.875, x2: 4.525, z2: 2.875, t: 0.10 },
      { x1: 3.735, z1: 5.40, x2: 4.525, z2: 5.40, t: 0.12 },
      { x1: 7.985, z1: 1.15, x2: 7.985, z2: 3.59, t: 0.14 },
      { x1: 7.985, z1: 3.59, x2: 10.89, z2: 3.59, t: 0.12, openings: [{ offset: 0.04, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1 }] },
      { x1: 8.95, z1: 3.59, x2: 8.95, z2: 5.40, t: 0.10, openings: [{ offset: 0.28, width: 1.24, sill: 0, height: 2.12, type: 'slider' }] },
      { x1: 10.10, z1: 3.59, x2: 10.10, z2: 5.40, t: 0.10 },
      { x1: 11.20, z1: 3.59, x2: 11.20, z2: 5.40, t: 0.10, openings: [{ offset: 0.45, width: 0.82, sill: 0, height: 2.10, type: 'door', swing: -1 }] },
      { x1: 8.95, z1: 5.40, x2: 10.10, z2: 5.40, t: 0.12 },
      { x1: 10.10, z1: 5.40, x2: 11.20, z2: 5.40, t: 0.12 },
      { x1: 11.20, z1: 5.40, x2: 12.90, z2: 5.40, t: 0.08, openings: [{ offset: 0.12, width: 1.46, sill: 0, height: 2.16, type: 'slider' }] },
      { x1: 12.90, z1: 4.26, x2: 12.90, z2: 6.785, t: 0.12, openings: [{ offset: 1.68, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] },
      { x1: 8.565, z1: 6.785, x2: 8.565, z2: 10.685, t: 0.14 },
      { x1: 11.445, z1: 6.785, x2: 11.445, z2: 10.685, t: 0.14 },
      { x1: 8.565, z1: 6.785, x2: 11.445, z2: 6.785, t: 0.14, openings: [{ offset: 0.18, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] },
      { x1: 11.445, z1: 6.785, x2: 14.65, z2: 6.785, t: 0.14, openings: [{ offset: 0.18, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] }
    ],
    accents: [
      { kind: 'art', x: 8.48, z: 8.70, w: 0.03, d: 3.72 },
      { kind: 'blue', x: 11.53, z: 8.72, w: 0.025, d: 3.65 },
      { kind: 'greige', x: 0.12, z: 7.575, w: 0.025, d: 4.15, arches: [6.08, 7.08, 8.08, 9.08] }
    ],
    ceilings: {
      w: 14.65, d: 10.10,
      trays: [
        { cx: 6.20, cz: 8.45, w: 3.30, d: 3.20 },
        { cx: 6.15, cz: 4.45, w: 2.60, d: 2.20 }
      ]
    },
    builtIns: [
      // ㄷ자 주방
      { kind: 'counter', x: 6.66, z: 1.56, w: 2.50, d: 0.65, sink: [6.55, 1.56], tv: [5.78, 1.30] },
      { kind: 'counter', x: 7.58, z: 2.98, w: 0.65, d: 2.15, cooktop: [7.58, 2.88] },
      { kind: 'counter', x: 6.86, z: 3.82, w: 2.08, d: 0.74 },
      { kind: 'upper_mirror', x: 6.62, z: 1.38, w: 2.35, d: 0.34 },
      { kind: 'hood', x: 7.68, z: 2.88, w: 0.42, d: 0.70 },
      { kind: 'fridge_bank', x: 4.16, z: 4.14, w: 0.66, d: 2.18, faceDir: 1 },
      { kind: 'ac_out', x: 2.82, z: 1.08 },
      { kind: 'hatch', x: 0.96, z: 1.22 },
      { kind: 'pantry', x: 9.52, z: 4.48, w: 0.96, d: 1.50, dark: true, openSide: 'W' },
      { kind: 'pantry', x: 10.65, z: 4.48, w: 0.92, d: 1.50, dark: false, openSide: 'E' },
      { kind: 'shoe', x: 12.62, z: 4.50, w: 0.40, d: 1.55 },
      { kind: 'bath_tub', x: 13.78, z: 5.52, w: 1.50, d: 2.30, orient: 'E' },
      { kind: 'bath_shower', x: 2.82, z: 4.14, w: 1.60, d: 2.30, orient: 'E' },
      { kind: 'powder', x: 0.36, z: 4.78, rot: 0 },
      { kind: 'closet', x: 0.33, z: 3.12, w: 0.42, d: 2.15 },
      { kind: 'closet', x: 1.60, z: 3.22, w: 0.42, d: 2.35 }
    ],
    curtains: [
      { x1: 0.20, x2: 3.64, z: 9.58, axis: 'x', dir: -1 },
      { x1: 4.00, x2: 8.40, z: 10.48, axis: 'x', dir: -1 },
      { x1: 8.72, x2: 11.28, z: 10.48, axis: 'x', dir: -1 },
      { x1: 11.60, x2: 14.48, z: 10.48, axis: 'x', dir: -1 }
    ],
    pendant: { x: 6.35, z: 5.35 },
    downlights: [[4.9, 7.2], [7.4, 7.2], [4.9, 9.6], [7.4, 9.6], [5.6, 2.8], [7.0, 2.8], [5.4, 4.6], [7.2, 4.6], [1.2, 6.4], [2.7, 6.4], [1.2, 8.7], [2.7, 8.7], [9.8, 8.6], [13.0, 8.6], [9.4, 2.0]],
    pointLights: [[6.2, 8.2, 0.45], [6.4, 3.8, 0.42], [1.9, 7.5, 0.40], [13.0, 8.6, 0.34], [10.0, 8.6, 0.34], [9.4, 2.1, 0.32], [1.0, 3.7, 0.28]],
    cadLines: [
      [0.0, 11.82, 14.65, 11.82, true],
      [0.0, 11.22, 3.845, 11.22, false], [3.845, 11.22, 8.565, 11.22, false], [8.565, 11.22, 11.445, 11.22, false], [11.445, 11.22, 14.65, 11.22, false],
      [0.0, -0.58, 10.89, -0.58, true],
      [-1.22, 0.58, -1.22, 10.685, true],
      [15.82, 3.59, 15.82, 10.685, true]
    ],
    roomRulers: [
      { id: 'master', name: '안방', x1: 0.15, z1: 5.52, x2: 3.75, z2: 9.65, wMm: 3600, dMm: 4200 },
      { id: 'living', name: '거실', x1: 3.96, z1: 5.85, x2: 8.46, z2: 10.55, wMm: 4500, dMm: 4680 },
      { id: 'kitchen', name: '주방/식당', x1: 4.55, z1: 1.30, x2: 7.90, z2: 5.40, wMm: 3200, dMm: 3900 },
      { id: 'bed2', name: '침실2', x1: 8.68, z1: 6.90, x2: 11.35, z2: 10.55, wMm: 2700, dMm: 3700 },
      { id: 'bed1', name: '침실1', x1: 11.56, z1: 6.90, x2: 14.52, z2: 10.55, wMm: 3000, dMm: 3700 },
      { id: 'alpha', name: '알파룸', x1: 8.12, z1: 0.72, x2: 10.76, z2: 3.48, wMm: 2600, dMm: 2850 },
      { id: 'dress', name: '드레스룸', x1: 0.14, z1: 2.02, x2: 1.82, z2: 5.30, wMm: 1700, dMm: 3490 },
      { id: 'entry', name: '현관', x1: 11.28, z1: 3.70, x2: 12.80, z2: 5.32, wMm: 1700, dMm: 1810 },
      { id: 'bath1', name: '욕실1', x1: 13.00, z1: 4.38, x2: 14.52, z2: 6.68, wMm: 1500, dMm: 2300 },
      { id: 'bath2', name: '욕실2', x1: 2.02, z1: 2.98, x2: 3.64, z2: 5.30, wMm: 1600, dMm: 2300 },
      { id: 'util', name: '다용도실', x1: 3.84, z1: 0.70, x2: 5.26, z2: 2.30, wMm: 1620, dMm: 1820 }
    ],
    labels: [
      { kind: 'room', group: 'room', focusId: 'living', text: '거실', sub: '4,500×4,680', x: 6.20, y: 0.22, z: 8.55 },
      { kind: 'room', group: 'room', focusId: 'kitchen', text: '주방/식당', sub: '3,200×3,900', x: 6.45, y: 0.22, z: 3.35 },
      { kind: 'room', group: 'room', focusId: 'master', text: '안방(확장)', sub: '3,600×4,200', x: 1.92, y: 0.22, z: 7.55 },
      { kind: 'room', group: 'room', focusId: 'bed2', text: '침실2', sub: '2,700×3,700', x: 10.00, y: 0.22, z: 8.70 },
      { kind: 'room', group: 'room', focusId: 'bed1', text: '침실1', sub: '3,000×3,700', x: 13.05, y: 0.22, z: 8.70 },
      { kind: 'room', group: 'room', focusId: 'alpha', text: '알파룸', sub: '2,600×2,850', x: 9.45, y: 0.22, z: 2.05 },
      { kind: 'room', group: 'room', focusId: 'dress', text: '드레스룸', sub: '1,700×3,490', x: 0.96, y: 0.22, z: 3.45 },
      { kind: 'room', group: 'room', focusId: 'entry', text: '현관', sub: '1,700×1,810', x: 12.05, y: 0.22, z: 4.50 },
      { kind: 'room', group: 'detail', text: '주방팬트리1', sub: '1,150×1,810', x: 9.52, y: 0.22, z: 4.50 },
      { kind: 'room', group: 'detail', text: '현관팬트리', sub: '1,100×1,810', x: 10.65, y: 0.22, z: 4.50 },
      { kind: 'room', group: 'detail', text: '욕실1', sub: '1,500×2,300', x: 13.78, y: 0.22, z: 5.52 },
      { kind: 'room', group: 'detail', text: '욕실2', sub: '1,600×2,300', x: 2.82, y: 0.22, z: 4.15 },
      { kind: 'room', group: 'detail', text: '다용도실', sub: '1,620×1,820', x: 4.55, y: 0.22, z: 1.50 },
      { kind: 'total', group: 'overall', text: '전체 폭 14,650 mm', x: 7.32, y: 0.06, z: 11.98 },
      { kind: 'dim', group: 'overall', text: '3,845', x: 1.92, y: 0.06, z: 11.22 },
      { kind: 'dim', group: 'overall', text: '4,720', x: 6.20, y: 0.06, z: 11.22 },
      { kind: 'dim', group: 'overall', text: '2,880', x: 10.00, y: 0.06, z: 11.22 },
      { kind: 'dim', group: 'overall', text: '3,205', x: 13.05, y: 0.06, z: 11.22 },
      { kind: 'total', group: 'overall', text: '북측 10,890 mm', x: 5.45, y: 0.06, z: -0.68 },
      { kind: 'total', group: 'overall', text: '서측 깊이 10,685 mm', x: -1.45, y: 0.06, z: 5.63 },
      { kind: 'total', group: 'overall', text: '동측 7,095 mm', x: 16.05, y: 0.06, z: 7.14 }
    ],
    roomBounds: {
      living: [3.75, 5.20, 8.70, 10.80], kitchen: [3.65, 0.50, 10.25, 5.60],
      master: [0.00, 5.25, 3.95, 9.90], bed2: [8.45, 6.65, 11.55, 10.80],
      bed1: [11.35, 6.65, 14.75, 10.80], alpha: [7.85, 0.50, 11.00, 3.70],
      dress: [0.00, 0.50, 3.85, 5.55], entry: [8.85, 3.45, 14.75, 6.90]
    },
    roomNames: {
      living: '거실', kitchen: '주방 / 식당 · 팬트리', master: '안방 (확장)',
      bed2: '침실 2', bed1: '침실 1', alpha: '알파룸',
      dress: '드레스룸 · 욕실 2', entry: '현관 · 팬트리 · 욕실 1'
    },
    roomPresets: [
      { id: 'overview', name: '전체 조감', short: '전체', x: 7.325, y: 0.5, z: 6.03, r: 15.8, th: 0.28, ph: 0.92 },
      { id: 'living', name: '거실 & 아트월', short: '거실', x: 6.2, y: 0.9, z: 8.4, r: 4.8, th: -0.45, ph: 1.24 },
      { id: 'kitchen', name: '주방·팬트리', short: '주방', x: 6.6, y: 0.9, z: 3.6, r: 4.8, th: 0.25, ph: 1.20 },
      { id: 'master', name: '안방 (확장)', short: '안방', x: 1.9, y: 0.85, z: 7.55, r: 4.8, th: 0.65, ph: 1.20 },
      { id: 'bed1', name: '침실1', short: '침실1', x: 13.0, y: 0.85, z: 8.8, r: 4.2, th: -0.45, ph: 1.20 },
      { id: 'bed2', name: '침실2', short: '침실2', x: 10.0, y: 0.85, z: 8.8, r: 4.2, th: -0.30, ph: 1.20 },
      { id: 'alpha', name: '알파룸', short: '알파룸', x: 9.4, y: 0.85, z: 2.1, r: 3.8, th: -0.35, ph: 1.18 },
      { id: 'dress', name: '드레스룸·욕실2', short: '드레스룸', x: 1.8, y: 0.9, z: 3.8, r: 4.2, th: -0.45, ph: 1.12 },
      { id: 'entry', name: '현관·욕실1', short: '현관', x: 12.2, y: 0.9, z: 5.1, r: 4.2, th: -0.35, ph: 1.15 }
    ],
    photoZones: {
      overview:       { x: 7.325, y: 0.5, z: 6.03, r: 15.8, th: 0.28, ph: 0.92, fov: 44, ceil: false, label: '실사 조감' },
      living_art:     { x: 7.6, y: 1.18, z: 8.4, r: 3.1, th: -1.18, ph: 1.48, fov: 52, ceil: true, label: '거실 아트월 뷰' },
      ldk_view:       { x: 6.4, y: 1.25, z: 4.4, r: 5.2, th: 0.06, ph: 1.50, fov: 52, ceil: true, label: '거실→주방 LDK' },
      master_hotel:   { x: 1.5, y: 1.12, z: 7.2, r: 2.6, th: 0.72, ph: 1.44, fov: 54, ceil: true, label: '안방 호텔뷰' },
      kitchen_island: { x: 6.8, y: 1.22, z: 2.8, r: 2.9, th: -0.58, ph: 1.44, fov: 52, ceil: true, label: '주방 아일랜드' },
      bed1_blue:      { x: 12.6, y: 1.15, z: 8.6, r: 2.4, th: 0.65, ph: 1.44, fov: 54, ceil: true, label: '침실1 뷰' }
    },
    roomDimSpecs: [
      { name: '거실 (확장)', size: '4,500 × 4,680', note: '남창 3,520×2,100 · 우물천장 · 아트월', preset: 'living' },
      { name: '주방 / 식당', size: '3,200 × 3,900', note: 'ㄷ자 주방 · 아일랜드 2,040×750', preset: 'kitchen' },
      { name: '안방 (발코니 확장)', size: '3,600 × 4,200', note: '발코니 통합 확장 · 남창 2,220×2,100', preset: 'master' },
      { name: '침실 1 (확장)', size: '3,000 × 3,700', note: '창호 1,820×2,100 · 문 900', preset: 'bed1' },
      { name: '침실 2 (확장)', size: '2,700 × 3,700', note: '창호 1,820×2,100 · 문 900', preset: 'bed2' },
      { name: '알파룸', size: '2,600 × 2,850', note: '북창 1,220×1,000 · 문 900', preset: 'alpha' },
      { name: '드레스룸·파우더', size: '1,700 × 3,490', note: '파우더장 · 시스템장 양면', preset: 'dress' },
      { name: '현관 · 팬트리', size: '1,700 + 1,100', note: '신발장·시스템선반·3연동 중문', preset: 'entry' },
      { name: '공용/부부욕실', size: '1,500 / 1,600 × 2,300', note: '욕실1 욕조 · 욕실2 샤워+비데', preset: 'entry' }
    ],
    defaultFurniture: [
      { type: 'rug_rect', name: '거실 다크그레이 러그', x: 6.20, z: 8.55, rot: 90, scaleX: 1.15, scaleZ: 1.05, color: '#787d85' },
      { type: 'sofa_l', name: '네이비 L형 카우치 소파', x: 4.88, z: 8.55, rot: 90, color: '#394860' },
      { type: 'coffee_table', name: '타원형 유리 커피테이블', x: 6.32, z: 8.65, rot: 90, color: '#272a30' },
      { type: 'tv_console', name: '플로팅 다크마블 TV장', x: 8.18, z: 8.55, rot: -90, scaleX: 1.12, color: '#33363d' },
      { type: 'tv_wall', name: '삼성 Neo QLED 75인치 TV', x: 8.40, z: 8.55, rot: -90, color: '#111827' },
      { type: 'floor_lamp', name: '거실 코너 스탠드', x: 4.30, z: 10.22, rot: 0, color: '#fbbf24' },
      { type: 'dining_set', name: '화이트 마블 6인 식탁', x: 6.35, z: 5.35, rot: 0, color: '#f3f2ee' },
      { type: 'rug_rect', name: '안방 베드 러그', x: 1.95, z: 7.30, rot: 0, scaleX: 0.95, scaleZ: 1.05, color: '#a8adb5' },
      { type: 'bed_king', name: '안방 호텔형 킹 침대', x: 1.25, z: 7.25, rot: 90, color: '#4d5159' },
      { type: 'nightstand', name: '안방 좌측 협탁', x: 0.48, z: 5.92, rot: 90, color: '#272a30' },
      { type: 'nightstand', name: '안방 우측 협탁', x: 0.48, z: 8.58, rot: 90, color: '#272a30' },
      { type: 'lounge_chair', name: '안방 창가 라운지체어', x: 2.95, z: 9.05, rot: -145, scaleX: 0.92, scaleZ: 0.92, color: '#d6cfc2' },
      { type: 'bed_single', name: '침실2 슈퍼싱글침대', x: 9.35, z: 9.35, rot: 180, color: '#2c3e5e' },
      { type: 'desk', name: '침실2 스터디 책상', x: 10.95, z: 8.45, rot: -90, scaleX: 0.95, color: '#d6d8dc' },
      { type: 'bed_single', name: '침실1 블루 싱글침대', x: 12.18, z: 8.95, rot: 180, color: '#284d85' },
      { type: 'desk', name: '침실1 책상', x: 13.62, z: 10.12, rot: 180, color: '#f3f2ee' },
      { type: 'wardrobe', name: '침실1 붙박이장', x: 13.68, z: 7.18, rot: 0, scaleX: 0.95, color: '#ece9e2' },
      { type: 'rug_round', name: '알파룸 원형러그', x: 9.55, z: 2.05, rot: 0, scaleX: 0.95, scaleZ: 0.95, color: '#1d4ed8' },
      { type: 'lounge_chair', name: '알파룸 라운지체어', x: 9.55, z: 1.95, rot: -35, color: '#cbd5e1' },
      { type: 'bookshelf', name: '알파룸 시스템 책장', x: 8.32, z: 1.65, rot: 90, scaleX: 1.05, color: '#e2e5ea' },
      { type: 'washtower', name: 'LG 트롬 오브제 워시타워 25kg', x: 4.28, z: 1.15, rot: 0, color: '#d8d5cf' }
    ]
  },

  // ---------------------------------------------------------------------------
  // 2. 84B㎡ 확장형 (191세대 · 타워형 + 대형팬트리 · 10.945m × 15.775m)
  // Official img1_2.jpg + PDF A-204 Exact Dimensions
  // ---------------------------------------------------------------------------
  '84B': {
    id: '84B',
    label: '84B',
    title: '84B㎡ 확장형',
    subtitle: '제일풍경채 검단Ⅳ 84B㎡ 확장형 · 타워형 + 대형팬트리 · 10.95m × 15.78m (191세대)',
    badge: '타워형 · 191세대',
    cx: 5.47,
    cz: 7.89,
    ceilH: 2.30,
    overviewCam: { pos: [0.0, 0.5, 0.2], r: 18.2, th: 0.26, ph: 0.88 },
    fpStart: [4.7, 13.2],
    bounds: [0.15, 0.15, 10.80, 15.62],
    specCards: [
      { label: '전용 / 공급면적', value: '84.86 / 110.31㎡', accent: true },
      { label: '남측 전체 폭', value: '10,945 mm', accent: true },
      { label: '동측 전체 깊이', value: '15,775 mm', accent: false },
      { label: '특화 공간', value: '대형팬트리 · 아일랜드', accent: false }
    ],
    floors: [
      { x1: 2.01, z1: 0.0, x2: 7.09, z2: 3.27, mat: 'main' },       // 침실1 (확장)
      { x1: 2.01, z1: 3.27, x2: 5.72, z2: 6.45, mat: 'main' },      // 침실2 (확장)
      { x1: 5.72, z1: 3.27, x2: 7.09, z2: 9.60, mat: 'main' },      // 복도
      { x1: 2.275, z1: 6.45, x2: 5.72, z2: 8.00, mat: 'main' },     // 대형 팬트리
      { x1: 7.09, z1: 7.67, x2: 8.15, z2: 9.25, mat: 'main' },      // 주방 팬트리1
      { x1: 0.0, z1: 8.00, x2: 7.09, z2: 10.85, mat: 'main' },      // 주방/식당
      { x1: 2.275, z1: 10.85, x2: 7.09, z2: 15.775, mat: 'main' },  // 거실 (확장)
      { x1: 7.09, z1: 10.96, x2: 10.945, z2: 15.775, mat: 'main' }, // 안방 (확장)
      { x1: 8.95, z1: 7.67, x2: 10.945, z2: 10.96, mat: 'main' },   // 드레스룸 & 파우더장
      // Tile / Wet zones
      { x1: 7.09, z1: 2.15, x2: 8.95, z2: 5.20, mat: 'entry', y: -0.02 }, // 현관 + 현관팬트리
      { x1: 7.09, z1: 5.20, x2: 8.95, z2: 7.67, mat: 'bath', y: -0.04 },  // 욕실1
      { x1: 7.09, z1: 8.43, x2: 8.95, z2: 10.96, mat: 'bath', y: -0.04 }, // 욕실2
      { x1: 0.0, z1: 6.45, x2: 2.275, z2: 8.00, mat: 'tile', y: -0.02 },  // 하향식 피난구
      { x1: 0.0, z1: 10.85, x2: 2.275, z2: 14.80, mat: 'tile', y: -0.02 } // 다용도실 + 실외기실
    ],
    walls: [
      // North & 침실1/2 exterior
      { x1: 2.01, z1: 0.0, x2: 7.09, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 1.55, width: 1.52, sill: 0.85, height: 1.15, type: 'window' }] },
      { x1: 2.01, z1: 0.0, x2: 2.01, z2: 3.27, t: 0.20, mat: 'ext', openings: [{ offset: 0.72, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 2.01, z1: 3.27, x2: 2.01, z2: 6.45, t: 0.20, mat: 'ext', openings: [{ offset: 0.65, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 0.0, z1: 6.45, x2: 2.01, z2: 6.45, t: 0.20, mat: 'ext' },
      // West exterior (피난구 -> 주방 -> 다용도실 -> 실외기실)
      { x1: 0.0, z1: 6.45, x2: 0.0, z2: 8.00, t: 0.20, mat: 'ext', openings: [{ offset: 0.30, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 0.0, z1: 8.00, x2: 0.0, z2: 10.85, t: 0.20, mat: 'ext', openings: [{ offset: 0.65, width: 1.50, sill: 1.05, height: 0.65, type: 'window' }] },
      { x1: 0.0, z1: 10.85, x2: 0.0, z2: 13.45, t: 0.20, mat: 'ext', openings: [{ offset: 0.80, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 0.0, z1: 13.45, x2: 0.0, z2: 14.80, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 14.80, x2: 2.275, z2: 14.80, t: 0.20, mat: 'ext', openings: [{ offset: 0.60, width: 1.02, sill: 0.30, height: 1.75, type: 'window' }] },
      { x1: 2.275, z1: 14.80, x2: 2.275, z2: 15.775, t: 0.20, mat: 'ext' },
      // South facade (거실 + 안방)
      { x1: 2.275, z1: 15.775, x2: 7.09, z2: 15.775, t: 0.20, mat: 'ext', openings: [{ offset: 0.65, width: 3.52, sill: 0.12, height: 2.08, type: 'window', railing: true }] },
      { x1: 7.09, z1: 15.775, x2: 10.945, z2: 15.775, t: 0.20, mat: 'ext', openings: [{ offset: 0.82, width: 2.22, sill: 0.18, height: 2.02, type: 'window', railing: true }] },
      // East exterior (안방/드레스룸 + 현관/욕실1)
      { x1: 10.945, z1: 7.67, x2: 10.945, z2: 15.775, t: 0.20, mat: 'ext' },
      { x1: 8.95, z1: 7.67, x2: 10.945, z2: 7.67, t: 0.20, mat: 'ext' },
      { x1: 8.95, z1: 2.15, x2: 8.95, z2: 7.67, t: 0.20, mat: 'ext', openings: [{ offset: 1.55, width: 1.12, sill: 0, height: 2.15, type: 'door' }] },
      { x1: 7.09, z1: 2.15, x2: 8.95, z2: 2.15, t: 0.20, mat: 'ext' },
      { x1: 7.09, z1: 0.0, x2: 7.09, z2: 2.15, t: 0.20, mat: 'ext' },
      // Interior partitions
      { x1: 2.01, z1: 3.27, x2: 7.09, z2: 3.27, t: 0.14, openings: [{ offset: 3.85, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1, hinge: 'end' }] }, // 침실1 남벽
      { x1: 5.72, z1: 3.27, x2: 5.72, z2: 6.45, t: 0.14, openings: [{ offset: 2.10, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1, hinge: 'end' }] }, // 침실2 동벽
      { x1: 2.01, z1: 6.45, x2: 5.72, z2: 6.45, t: 0.14 }, // 침실2 | 대형팬트리
      { x1: 2.275, z1: 6.45, x2: 2.275, z2: 8.00, t: 0.14, openings: [{ offset: 0.35, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] }, // 피난구 문
      { x1: 0.0, z1: 8.00, x2: 5.72, z2: 8.00, t: 0.14 }, // 피난구/대형팬트리 | 주방
      { x1: 5.72, z1: 6.45, x2: 5.72, z2: 8.00, t: 0.10, openings: [{ offset: 0.20, width: 1.15, sill: 0, height: 2.12, type: 'slider' }] }, // 대형팬트리 유리도어
      { x1: 7.09, z1: 3.27, x2: 8.95, z2: 3.27, t: 0.10, openings: [{ offset: 0.50, width: 0.82, sill: 0, height: 2.10, type: 'door', swing: 1 }] }, // 현관팬트리 문
      { x1: 7.09, z1: 3.27, x2: 7.09, z2: 5.20, t: 0.08, openings: [{ offset: 0.22, width: 1.48, sill: 0, height: 2.16, type: 'slider' }] }, // 현관 3연동 중문
      { x1: 7.09, z1: 5.20, x2: 8.95, z2: 5.20, t: 0.12 },
      { x1: 7.09, z1: 5.20, x2: 7.09, z2: 7.67, t: 0.12, openings: [{ offset: 1.55, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] }, // 욕실1 문
      { x1: 7.09, z1: 7.67, x2: 8.95, z2: 7.67, t: 0.12 },
      { x1: 7.09, z1: 7.67, x2: 7.09, z2: 9.25, t: 0.10, openings: [{ offset: 0.25, width: 0.95, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리1
      { x1: 7.09, z1: 9.25, x2: 7.09, z2: 10.96, t: 0.14 },
      { x1: 8.95, z1: 7.67, x2: 8.95, z2: 10.96, t: 0.12, openings: [{ offset: 2.15, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: -1, hinge: 'end' }] }, // 욕실2 문
      { x1: 7.09, z1: 10.96, x2: 8.95, z2: 10.96, t: 0.14 },
      { x1: 8.95, z1: 10.96, x2: 10.945, z2: 10.96, t: 0.10, openings: [{ offset: 0.25, width: 1.45, sill: 0, height: 2.15, type: 'arch' }] }, // 안방-드레스룸 오픈
      { x1: 7.09, z1: 10.96, x2: 7.09, z2: 15.775, t: 0.16, openings: [{ offset: 0.18, width: 0.95, sill: 0, height: 2.12, type: 'door', swing: 1 }] }, // 안방 문
      { x1: 0.0, z1: 10.85, x2: 2.275, z2: 10.85, t: 0.12, openings: [{ offset: 1.25, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1, hinge: 'end' }] }, // 다용도실 문
      { x1: 2.275, z1: 10.85, x2: 2.275, z2: 14.80, t: 0.16 }, // 다용도실/실외기실 | 거실 아트월
      { x1: 0.0, z1: 13.45, x2: 2.275, z2: 13.45, t: 0.12, openings: [{ offset: 0.70, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: 1 }] } // 실외기실 문
    ],
    accents: [
      { kind: 'art', x: 2.38, z: 13.20, w: 0.03, d: 4.30 },
      { kind: 'greige', x: 10.82, z: 13.36, w: 0.025, d: 4.55, arches: [11.80, 12.80, 13.80, 14.80] },
      { kind: 'blue', x: 2.13, z: 1.64, w: 0.025, d: 3.05 }
    ],
    ceilings: {
      w: 10.95, d: 15.78,
      trays: [
        { cx: 4.68, cz: 13.15, w: 3.30, d: 3.60 },
        { cx: 4.68, cz: 9.65, w: 3.00, d: 2.00 }
      ]
    },
    builtIns: [
      { kind: 'counter', x: 0.42, z: 9.42, w: 0.68, d: 2.65, sink: [0.42, 9.40] },
      { kind: 'counter', x: 2.10, z: 8.40, w: 2.75, d: 0.65, cooktop: [2.30, 8.40] },
      { kind: 'counter', x: 2.25, z: 10.35, w: 2.15, d: 0.78 },
      { kind: 'upper_mirror', x: 0.30, z: 9.42, w: 0.34, d: 2.50 },
      { kind: 'hood', x: 2.30, z: 8.28, w: 0.70, d: 0.42 },
      { kind: 'fridge_bank', x: 4.55, z: 8.38, w: 2.05, d: 0.66, faceDir: 2 },
      { kind: 'ac_out', x: 1.15, z: 14.25 },
      { kind: 'hatch', x: 1.10, z: 7.22 },
      { kind: 'pantry', x: 4.00, z: 7.22, w: 3.10, d: 1.25, dark: true, openSide: 'E' },
      { kind: 'pantry', x: 7.60, z: 8.45, w: 0.85, d: 1.30, dark: true, openSide: 'W' },
      { kind: 'shoe', x: 8.68, z: 4.25, w: 0.38, d: 1.50 },
      { kind: 'bath_tub', x: 8.02, z: 6.44, w: 1.65, d: 2.30, orient: 'E' },
      { kind: 'bath_shower', x: 8.02, z: 9.70, w: 1.65, d: 2.30, orient: 'W' },
      { kind: 'powder', x: 10.55, z: 10.25, rot: 180 },
      { kind: 'closet', x: 10.58, z: 8.85, w: 0.42, d: 2.10 },
      { kind: 'closet', x: 9.28, z: 8.85, w: 0.42, d: 2.10 }
    ],
    curtains: [
      { x1: 2.45, x2: 6.90, z: 15.56, axis: 'x', dir: -1 },
      { x1: 7.25, x2: 10.75, z: 15.56, axis: 'x', dir: -1 },
      { x1: 0.25, x2: 3.05, z: 2.22, axis: 'z', dir: 1 },
      { x1: 3.45, x2: 6.25, z: 2.22, axis: 'z', dir: 1 }
    ],
    pendant: { x: 4.75, z: 10.45 },
    downlights: [[3.5, 11.8], [5.8, 11.8], [3.5, 14.3], [5.8, 14.3], [3.2, 9.5], [5.4, 9.5], [8.3, 12.2], [9.8, 12.2], [8.3, 14.5], [9.8, 14.5], [4.5, 1.6], [3.8, 4.8]],
    pointLights: [[4.7, 13.0, 0.48], [4.2, 9.6, 0.42], [9.0, 13.2, 0.42], [4.5, 1.6, 0.36], [3.8, 4.8, 0.34], [9.9, 9.3, 0.30]],
    cadLines: [
      [0.0, 16.85, 10.945, 16.85, true],
      [0.0, 16.28, 2.275, 16.28, false], [2.275, 16.28, 7.09, 16.28, false], [7.09, 16.28, 10.945, 16.28, false],
      [11.95, 0.0, 11.95, 15.775, true],
      [-1.05, 6.45, -1.05, 15.775, true]
    ],
    roomRulers: [
      { id: 'living', name: '거실', x1: 2.40, z1: 10.95, x2: 6.95, z2: 15.62, wMm: 4500, dMm: 4700 },
      { id: 'kitchen', name: '주방/식당', x1: 0.15, z1: 8.15, x2: 6.95, z2: 10.85, wMm: 6700, dMm: 2700 },
      { id: 'master', name: '안방', x1: 7.22, z1: 11.08, x2: 10.82, z2: 15.62, wMm: 3600, dMm: 4600 },
      { id: 'bed1', name: '침실1', x1: 2.15, z1: 0.15, x2: 6.95, z2: 3.15, wMm: 4800, dMm: 3000 },
      { id: 'bed2', name: '침실2', x1: 2.15, z1: 3.40, x2: 5.58, z2: 6.32, wMm: 3500, dMm: 3000 },
      { id: 'pantry_big', name: '대형팬트리', x1: 2.40, z1: 6.58, x2: 5.60, z2: 7.88, wMm: 3200, dMm: 1370 },
      { id: 'dress', name: '드레스룸', x1: 9.05, z1: 7.80, x2: 10.82, z2: 10.85, wMm: 1860, dMm: 3150 },
      { id: 'entry', name: '현관', x1: 7.20, z1: 3.38, x2: 8.82, z2: 5.08, wMm: 1650, dMm: 1930 },
      { id: 'util', name: '다용도실', x1: 0.15, z1: 10.98, x2: 2.15, z2: 13.32, wMm: 2050, dMm: 2450 }
    ],
    labels: [
      { kind: 'room', group: 'room', focusId: 'living', text: '거실', sub: '4,500×4,700', x: 4.68, y: 0.22, z: 13.30 },
      { kind: 'room', group: 'room', focusId: 'kitchen', text: '주방/식당', sub: '아일랜드 LDK', x: 3.85, y: 0.22, z: 9.55 },
      { kind: 'room', group: 'room', focusId: 'master', text: '안방(확장)', sub: '3,600×4,600', x: 9.02, y: 0.22, z: 13.40 },
      { kind: 'room', group: 'room', focusId: 'bed1', text: '침실1', sub: '4,800×3,000', x: 4.55, y: 0.22, z: 1.65 },
      { kind: 'room', group: 'room', focusId: 'bed2', text: '침실2', sub: '3,500×3,000', x: 3.85, y: 0.22, z: 4.85 },
      { kind: 'room', group: 'room', focusId: 'dress', text: '드레스룸', sub: '1,860×3,150', x: 9.95, y: 0.22, z: 9.30 },
      { kind: 'room', group: 'room', focusId: 'entry', text: '현관', sub: '1,650×1,930', x: 8.02, y: 0.22, z: 4.25 },
      { kind: 'room', group: 'detail', text: '대형팬트리', sub: '3,200×1,370', x: 4.00, y: 0.22, z: 7.22 },
      { kind: 'room', group: 'detail', text: '욕실1', sub: '1,650×2,300', x: 8.02, y: 0.22, z: 6.45 },
      { kind: 'room', group: 'detail', text: '욕실2', sub: '1,600×2,300', x: 8.02, y: 0.22, z: 9.75 },
      { kind: 'room', group: 'detail', text: '다용도실', sub: '2,050×2,450', x: 1.14, y: 0.22, z: 12.15 },
      { kind: 'total', group: 'overall', text: '전체 폭 10,945 mm', x: 5.47, y: 0.06, z: 17.02 },
      { kind: 'dim', group: 'overall', text: '2,275', x: 1.14, y: 0.06, z: 16.28 },
      { kind: 'dim', group: 'overall', text: '4,815', x: 4.68, y: 0.06, z: 16.28 },
      { kind: 'dim', group: 'overall', text: '3,855', x: 9.02, y: 0.06, z: 16.28 },
      { kind: 'total', group: 'overall', text: '전체 깊이 15,775 mm', x: 12.25, y: 0.06, z: 7.89 }
    ],
    roomBounds: {
      living: [2.15, 10.60, 7.20, 15.85], kitchen: [0.0, 6.40, 7.20, 11.10],
      master: [7.00, 10.80, 11.05, 15.85], bed1: [1.90, 0.0, 7.20, 3.40],
      bed2: [1.90, 3.15, 5.85, 6.60], dress: [7.00, 7.55, 11.05, 11.10],
      entry: [5.60, 2.05, 9.05, 7.80]
    },
    roomNames: {
      living: '거실', kitchen: '주방 / 식당 · 대형팬트리', master: '안방 (확장)',
      bed1: '침실 1', bed2: '침실 2', dress: '드레스룸 · 욕실 2', entry: '현관 · 욕실 1'
    },
    roomPresets: [
      { id: 'overview', name: '전체 조감', short: '전체', x: 5.47, y: 0.5, z: 8.1, r: 18.2, th: 0.26, ph: 0.88 },
      { id: 'living', name: '거실 & 아트월', short: '거실', x: 4.68, y: 0.9, z: 13.3, r: 5.0, th: 0.45, ph: 1.24 },
      { id: 'kitchen', name: '주방·대형팬트리', short: '주방', x: 3.9, y: 0.9, z: 9.3, r: 5.0, th: -0.25, ph: 1.18 },
      { id: 'master', name: '안방 (확장)', short: '안방', x: 9.0, y: 0.85, z: 13.4, r: 4.8, th: -0.58, ph: 1.20 },
      { id: 'bed1', name: '침실1', short: '침실1', x: 4.5, y: 0.85, z: 1.65, r: 4.4, th: 0.35, ph: 1.18 },
      { id: 'bed2', name: '침실2', short: '침실2', x: 3.85, y: 0.85, z: 4.85, r: 4.2, th: 0.35, ph: 1.18 },
      { id: 'dress', name: '드레스룸·욕실2', short: '드레스룸', x: 9.2, y: 0.9, z: 9.3, r: 4.2, th: 0.40, ph: 1.12 },
      { id: 'entry', name: '현관·욕실1', short: '현관', x: 7.9, y: 0.9, z: 5.2, r: 4.4, th: 0.35, ph: 1.15 }
    ],
    photoZones: {
      overview:       { x: 5.47, y: 0.5, z: 8.1, r: 18.2, th: 0.26, ph: 0.88, fov: 44, ceil: false, label: '실사 조감' },
      living_art:     { x: 3.4, y: 1.18, z: 13.2, r: 3.2, th: 1.15, ph: 1.48, fov: 52, ceil: true, label: '거실 아트월 뷰' },
      ldk_view:       { x: 4.5, y: 1.25, z: 9.5, r: 5.4, th: 0.05, ph: 1.50, fov: 52, ceil: true, label: '거실→주방 LDK' },
      master_hotel:   { x: 9.4, y: 1.12, z: 13.4, r: 2.6, th: -0.75, ph: 1.44, fov: 54, ceil: true, label: '안방 호텔뷰' },
      kitchen_island: { x: 2.6, y: 1.22, z: 9.5, r: 3.0, th: 0.65, ph: 1.44, fov: 52, ceil: true, label: '주방 아일랜드' },
      bed1_blue:      { x: 4.4, y: 1.15, z: 1.65, r: 2.6, th: 0.65, ph: 1.44, fov: 54, ceil: true, label: '침실1 뷰' }
    },
    roomDimSpecs: [
      { name: '거실 (확장)', size: '4,500 × 4,700', note: '남창 3,520×2,100 · 우물천장', preset: 'living' },
      { name: '주방 / 식당', size: '6,700 × 2,700', note: '아일랜드 식탁 · 대형팬트리 인접', preset: 'kitchen' },
      { name: '안방 (확장)', size: '3,600 × 4,600', note: '발코니 확장 통합 · 남창 2,220×2,100', preset: 'master' },
      { name: '침실 1 (확장)', size: '4,800 × 3,000', note: '양면 채광 · 북창+서창', preset: 'bed1' },
      { name: '침실 2 (확장)', size: '3,500 × 3,000', note: '서창 1,820×2,100 · 붙박이장', preset: 'bed2' },
      { name: '대형 팬트리', size: '3,200 × 1,370', note: '시스템 선반 · 유리도어 옵션', preset: 'kitchen' },
      { name: '드레스룸·파우더', size: '1,860 × 3,150', note: '양면 시스템장 + 파우더장', preset: 'dress' },
      { name: '다용도실', size: '2,050 × 2,450', note: '워시타워 공간 · 실외기실 연결', preset: 'kitchen' }
    ],
    defaultFurniture: [
      { type: 'rug_rect', name: '거실 러그', x: 4.70, z: 13.30, rot: 90, scaleX: 1.15, scaleZ: 1.05, color: '#787d85' },
      { type: 'sofa_l', name: 'L형 카우치 소파', x: 6.02, z: 13.30, rot: -90, color: '#394860' },
      { type: 'coffee_table', name: '유리 커피테이블', x: 4.65, z: 13.30, rot: 90, color: '#272a30' },
      { type: 'tv_console', name: '플로팅 TV 거실장', x: 2.68, z: 13.30, rot: 90, scaleX: 1.12, color: '#33363d' },
      { type: 'tv_wall', name: '삼성 Neo QLED 75인치 TV', x: 2.46, z: 13.30, rot: 90, color: '#111827' },
      { type: 'dining_set', name: '6인 마블 식탁세트', x: 4.75, z: 10.45, rot: 0, color: '#f3f2ee' },
      { type: 'rug_rect', name: '안방 베드 러그', x: 9.05, z: 13.35, rot: 0, scaleX: 0.95, scaleZ: 1.05, color: '#a8adb5' },
      { type: 'bed_king', name: '안방 킹 침대', x: 9.70, z: 13.35, rot: -90, color: '#4d5159' },
      { type: 'nightstand', name: '안방 협탁', x: 10.45, z: 12.02, rot: -90, color: '#272a30' },
      { type: 'nightstand', name: '안방 협탁', x: 10.45, z: 14.68, rot: -90, color: '#272a30' },
      { type: 'lounge_chair', name: '안방 라운지체어', x: 7.95, z: 14.95, rot: 145, color: '#d6cfc2' },
      { type: 'bed_single', name: '침실1 싱글침대', x: 3.25, z: 1.15, rot: 90, color: '#284d85' },
      { type: 'desk', name: '침실1 책상', x: 5.55, z: 0.72, rot: 0, color: '#f3f2ee' },
      { type: 'bed_single', name: '침실2 싱글침대', x: 3.15, z: 4.45, rot: 90, color: '#2c3e5e' },
      { type: 'desk', name: '침실2 책상', x: 3.50, z: 5.95, rot: 180, color: '#d6d8dc' },
      { type: 'wardrobe', name: '침실2 붙박이장', x: 5.25, z: 4.45, rot: -90, scaleX: 0.95, color: '#ece9e2' },
      { type: 'washtower', name: 'LG 트롬 오브제 워시타워 25kg', x: 0.60, z: 12.20, rot: 90, color: '#d8d5cf' }
    ]
  },

  // ---------------------------------------------------------------------------
  // 3. 84C㎡ 확장형 (98세대 · 3면개방 + 거실·알파룸 통합형 · 12.435m × 15.11m)
  // Official img1_3.jpg + PDF A-206 Exact Dimensions
  // ---------------------------------------------------------------------------
  '84C': {
    id: '84C',
    label: '84C',
    title: '84C㎡ 확장형',
    subtitle: '제일풍경채 검단Ⅳ 84C㎡ 확장형 · 타워형 + 알파룸 · 12.44m × 15.11m (98세대)',
    badge: '알파룸 · 98세대',
    cx: 6.22,
    cz: 7.55,
    ceilH: 2.30,
    overviewCam: { pos: [0.0, 0.5, 0.2], r: 18.0, th: 0.26, ph: 0.88 },
    fpStart: [6.2, 12.6],
    bounds: [0.15, 0.15, 12.28, 14.95],
    specCards: [
      { label: '전용 / 공급면적', value: '84.87 / 111.86㎡', accent: true },
      { label: '남측 전체 폭', value: '12,435 mm', accent: true },
      { label: '동측 전체 깊이', value: '15,110 mm', accent: false },
      { label: '특화 공간', value: '거실+알파룸 확장 · 3면채광', accent: false }
    ],
    floors: [
      { x1: 6.20, z1: 0.0, x2: 10.50, z2: 2.945, mat: 'main' },      // 침실1 (확장)
      { x1: 7.45, z1: 2.945, x2: 11.10, z2: 6.165, mat: 'main' },    // 침실2 (확장)
      { x1: 6.20, z1: 2.945, x2: 7.45, z2: 8.70, mat: 'main' },      // 복도
      { x1: 0.0, z1: 5.45, x2: 2.46, z2: 8.34, mat: 'main' },        // 드레스룸 & 파우더장
      { x1: 0.0, z1: 8.34, x2: 3.855, z2: 12.61, mat: 'main' },      // 안방 (확장)
      { x1: 4.95, z1: 7.33, x2: 6.20, z2: 8.70, mat: 'main' },       // 주방 팬트리1
      { x1: 3.855, z1: 8.70, x2: 8.545, z2: 15.11, mat: 'main' },    // 거실 (확장)
      { x1: 7.45, z1: 8.19, x2: 12.435, z2: 11.53, mat: 'main' },    // 주방/식당
      { x1: 8.545, z1: 11.53, x2: 11.105, z2: 15.11, mat: 'main' },  // 알파룸 (확장)
      // Tile / Wet
      { x1: 3.25, z1: 2.945, x2: 6.20, z2: 4.86, mat: 'entry', y: -0.02 }, // 현관 + 현관팬트리
      { x1: 4.45, z1: 4.86, x2: 6.20, z2: 7.33, mat: 'bath', y: -0.04 },   // 욕실1
      { x1: 2.46, z1: 5.45, x2: 4.23, z2: 8.34, mat: 'bath', y: -0.04 },   // 욕실2
      { x1: 8.545, z1: 6.165, x2: 12.435, z2: 8.19, mat: 'tile', y: -0.02 }, // 다용도실 + 실외기실
      { x1: 11.105, z1: 11.53, x2: 12.435, z2: 13.61, mat: 'tile', y: -0.02 } // 하향식 피난구
    ],
    walls: [
      // North & 침실1/2 exterior
      { x1: 6.20, z1: 0.0, x2: 10.50, z2: 0.0, t: 0.20, mat: 'ext' },
      { x1: 6.20, z1: 0.0, x2: 6.20, z2: 2.945, t: 0.20, mat: 'ext' },
      { x1: 10.50, z1: 0.0, x2: 10.50, z2: 2.945, t: 0.20, mat: 'ext', openings: [{ offset: 0.55, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 10.50, z1: 2.945, x2: 11.10, z2: 2.945, t: 0.20, mat: 'ext' },
      { x1: 11.10, z1: 2.945, x2: 11.10, z2: 6.165, t: 0.20, mat: 'ext', openings: [{ offset: 0.65, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 11.10, z1: 5.45, x2: 12.435, z2: 5.45, t: 0.20, mat: 'ext' },
      // East exterior (실외기실 -> 다용도실 -> 주방 -> 피난구)
      { x1: 12.435, z1: 5.45, x2: 12.435, z2: 7.15, t: 0.20, mat: 'ext', openings: [{ offset: 0.35, width: 1.02, sill: 0.30, height: 1.75, type: 'window' }] },
      { x1: 12.435, z1: 7.15, x2: 12.435, z2: 8.19, t: 0.20, mat: 'ext', openings: [{ offset: 0.12, width: 0.80, sill: 1.05, height: 0.70, type: 'window' }] },
      { x1: 12.435, z1: 8.19, x2: 12.435, z2: 11.53, t: 0.20, mat: 'ext', openings: [{ offset: 0.90, width: 1.50, sill: 1.05, height: 0.65, type: 'window' }] },
      { x1: 12.435, z1: 11.53, x2: 12.435, z2: 13.61, t: 0.20, mat: 'ext', openings: [{ offset: 0.55, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 11.105, z1: 13.61, x2: 12.435, z2: 13.61, t: 0.20, mat: 'ext' },
      { x1: 11.105, z1: 13.61, x2: 11.105, z2: 15.11, t: 0.20, mat: 'ext' },
      // South facade (알파룸 + 거실 + 안방)
      { x1: 8.545, z1: 15.11, x2: 11.105, z2: 15.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.52, width: 1.52, sill: 0.20, height: 2.00, type: 'window', railing: true }] },
      { x1: 3.855, z1: 15.11, x2: 8.545, z2: 15.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.58, width: 3.52, sill: 0.12, height: 2.08, type: 'window', railing: true }] },
      { x1: 3.855, z1: 12.61, x2: 3.855, z2: 15.11, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 12.61, x2: 3.855, z2: 12.61, t: 0.20, mat: 'ext', openings: [{ offset: 0.82, width: 2.22, sill: 0.18, height: 2.02, type: 'window', railing: true }] },
      // West exterior (안방/드레스룸 + 현관)
      { x1: 0.0, z1: 5.45, x2: 0.0, z2: 12.61, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 5.45, x2: 3.25, z2: 5.45, t: 0.20, mat: 'ext' },
      { x1: 3.25, z1: 2.945, x2: 3.25, z2: 5.45, t: 0.20, mat: 'ext' },
      { x1: 3.25, z1: 2.945, x2: 6.20, z2: 2.945, t: 0.20, mat: 'ext', openings: [{ offset: 1.15, width: 1.12, sill: 0, height: 2.15, type: 'door' }] },
      // Interior partitions
      { x1: 6.20, z1: 2.945, x2: 10.50, z2: 2.945, t: 0.14, openings: [{ offset: 0.20, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1 }] }, // 침실1 문
      { x1: 7.45, z1: 2.945, x2: 7.45, z2: 6.165, t: 0.14, openings: [{ offset: 2.15, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1, hinge: 'end' }] }, // 침실2 문
      { x1: 7.45, z1: 6.165, x2: 11.10, z2: 6.165, t: 0.14 },
      { x1: 4.15, z1: 2.945, x2: 4.15, z2: 4.86, t: 0.10, openings: [{ offset: 0.55, width: 0.80, sill: 0, height: 2.10, type: 'door', swing: -1 }] }, // 현관팬트리 문
      { x1: 6.20, z1: 2.945, x2: 6.20, z2: 4.86, t: 0.08, openings: [{ offset: 0.20, width: 1.48, sill: 0, height: 2.16, type: 'slider' }] }, // 현관 3연동 중문
      { x1: 3.25, z1: 4.86, x2: 6.20, z2: 4.86, t: 0.12 },
      { x1: 4.45, z1: 4.86, x2: 4.45, z2: 7.33, t: 0.12 },
      { x1: 6.20, z1: 4.86, x2: 6.20, z2: 7.33, t: 0.12, openings: [{ offset: 0.15, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: -1 }] }, // 욕실1 문 (북측)
      { x1: 4.45, z1: 7.33, x2: 6.20, z2: 7.33, t: 0.12 },
      { x1: 4.95, z1: 7.33, x2: 4.95, z2: 8.70, t: 0.10 },
      { x1: 6.20, z1: 7.33, x2: 6.20, z2: 8.70, t: 0.10, openings: [{ offset: 0.22, width: 0.90, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리1
      { x1: 2.46, z1: 5.45, x2: 2.46, z2: 8.34, t: 0.12, openings: [{ offset: 1.95, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] }, // 욕실2 문
      { x1: 4.23, z1: 5.45, x2: 4.23, z2: 8.34, t: 0.12 },
      { x1: 2.46, z1: 8.34, x2: 6.20, z2: 8.34, t: 0.14 },
      { x1: 0.0, z1: 8.34, x2: 2.46, z2: 8.34, t: 0.10, openings: [{ offset: 0.35, width: 1.45, sill: 0, height: 2.15, type: 'arch' }] }, // 안방-드레스룸
      { x1: 3.855, z1: 8.34, x2: 3.855, z2: 12.61, t: 0.16, openings: [{ offset: 0.15, width: 0.95, sill: 0, height: 2.12, type: 'door', swing: -1 }] }, // 안방 문
      { x1: 8.545, z1: 6.165, x2: 8.545, z2: 8.19, t: 0.12 },
      { x1: 8.545, z1: 8.19, x2: 12.435, z2: 8.19, t: 0.12, openings: [{ offset: 1.25, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1 }] }, // 다용도실 문
      { x1: 11.10, z1: 5.45, x2: 11.10, z2: 7.15, t: 0.12, openings: [{ offset: 0.80, width: 0.78, sill: 0, height: 2.05, type: 'door', swing: -1 }] }, // 실외기실 문 (서측)
      { x1: 11.10, z1: 7.15, x2: 12.435, z2: 7.15, t: 0.12 },
      { x1: 8.545, z1: 11.53, x2: 12.435, z2: 11.53, t: 0.14, openings: [{ offset: 0.20, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] }, // 알파룸 문
      { x1: 8.545, z1: 11.53, x2: 8.545, z2: 15.11, t: 0.12 }, // 거실 | 알파룸 벽
      { x1: 11.105, z1: 11.53, x2: 11.105, z2: 13.61, t: 0.12, openings: [{ offset: 0.15, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: -1 }] } // 피난구 문
    ],
    accents: [
      { kind: 'art', x: 3.96, z: 11.80, w: 0.03, d: 4.40 },
      { kind: 'greige', x: 0.12, z: 10.48, w: 0.025, d: 4.05, arches: [9.0, 10.0, 11.0, 12.0] },
      { kind: 'blue', x: 10.38, z: 1.48, w: 0.025, d: 2.75 }
    ],
    ceilings: {
      w: 12.44, d: 15.11,
      trays: [
        { cx: 6.20, cz: 12.10, w: 3.30, d: 3.80 },
        { cx: 9.20, cz: 9.80, w: 2.60, d: 2.00 }
      ]
    },
    builtIns: [
      // ㄷ자 주방 (East side)
      { kind: 'counter', x: 12.02, z: 9.85, w: 0.68, d: 3.05, sink: [12.02, 9.85] },
      { kind: 'counter', x: 10.95, z: 11.12, w: 2.10, d: 0.65, cooktop: [10.80, 11.12] },
      { kind: 'counter', x: 10.25, z: 9.85, w: 0.72, d: 2.10 },
      { kind: 'upper_mirror', x: 12.15, z: 9.85, w: 0.34, d: 2.80 },
      { kind: 'hood', x: 10.80, z: 11.24, w: 0.70, d: 0.42 },
      { kind: 'fridge_bank', x: 8.20, z: 8.55, w: 2.05, d: 0.66, faceDir: 2 },
      { kind: 'ac_out', x: 11.78, z: 6.30 },
      { kind: 'hatch', x: 11.78, z: 12.55 },
      { kind: 'pantry', x: 5.58, z: 8.00, w: 1.05, d: 1.15, dark: true, openSide: 'E' },
      { kind: 'pantry', x: 3.70, z: 3.90, w: 0.75, d: 1.55, dark: false, openSide: 'E' },
      { kind: 'shoe', x: 4.55, z: 4.62, w: 1.45, d: 0.38 },
      { kind: 'bath_tub', x: 5.32, z: 6.10, w: 1.60, d: 2.30, orient: 'E' },
      { kind: 'bath_shower', x: 3.35, z: 6.90, w: 1.60, d: 2.30, orient: 'E' },
      { kind: 'powder', x: 0.36, z: 7.75, rot: 0 },
      { kind: 'closet', x: 0.33, z: 6.45, w: 0.42, d: 1.85 },
      { kind: 'closet', x: 2.15, z: 6.45, w: 0.42, d: 1.85 }
    ],
    curtains: [
      { x1: 0.20, x2: 3.65, z: 12.40, axis: 'x', dir: -1 },
      { x1: 4.05, x2: 8.35, z: 14.90, axis: 'x', dir: -1 },
      { x1: 8.70, x2: 10.95, z: 14.90, axis: 'x', dir: -1 }
    ],
    pendant: { x: 8.55, z: 9.85 },
    downlights: [[5.1, 10.8], [7.3, 10.8], [5.1, 13.5], [7.3, 13.5], [8.5, 9.6], [10.4, 9.6], [1.2, 9.6], [2.7, 9.6], [1.2, 11.6], [2.7, 11.6], [8.3, 1.5], [9.2, 4.5], [9.8, 13.3]],
    pointLights: [[6.2, 12.2, 0.48], [9.2, 9.8, 0.42], [1.9, 10.4, 0.40], [8.3, 1.5, 0.34], [9.2, 4.5, 0.34], [9.8, 13.3, 0.34]],
    cadLines: [
      [0.0, 16.15, 12.435, 16.15, true],
      [0.0, 15.60, 3.855, 15.60, false], [3.855, 15.60, 8.545, 15.60, false], [8.545, 15.60, 11.105, 15.60, false], [11.105, 15.60, 12.435, 15.60, false],
      [13.45, 0.0, 13.45, 15.11, true],
      [-1.05, 5.45, -1.05, 12.61, true]
    ],
    roomRulers: [
      { id: 'master', name: '안방', x1: 0.15, z1: 8.48, x2: 3.74, z2: 12.48, wMm: 3600, dMm: 4100 },
      { id: 'living', name: '거실', x1: 3.98, z1: 8.85, x2: 8.42, z2: 14.95, wMm: 4500, dMm: 6100 },
      { id: 'kitchen', name: '주방/식당', x1: 7.58, z1: 8.32, x2: 12.28, z2: 11.40, wMm: 4600, dMm: 3100 },
      { id: 'alpha', name: '알파룸', x1: 8.68, z1: 11.66, x2: 10.98, z2: 14.95, wMm: 2350, dMm: 3350 },
      { id: 'bed1', name: '침실1', x1: 6.34, z1: 0.15, x2: 10.38, z2: 2.82, wMm: 4100, dMm: 2700 },
      { id: 'bed2', name: '침실2', x1: 7.58, z1: 3.08, x2: 10.96, z2: 6.04, wMm: 3450, dMm: 3000 },
      { id: 'dress', name: '드레스룸', x1: 0.14, z1: 5.58, x2: 2.34, z2: 8.22, wMm: 2250, dMm: 2700 },
      { id: 'entry', name: '현관', x1: 4.25, z1: 3.08, x2: 6.08, z2: 4.74, wMm: 1850, dMm: 1700 }
    ],
    labels: [
      { kind: 'room', group: 'room', focusId: 'living', text: '거실', sub: '4,500×6,100', x: 6.20, y: 0.22, z: 12.20 },
      { kind: 'room', group: 'room', focusId: 'kitchen', text: '주방/식당', sub: '4,600×3,100', x: 9.80, y: 0.22, z: 9.85 },
      { kind: 'room', group: 'room', focusId: 'master', text: '안방(확장)', sub: '3,600×4,100', x: 1.92, y: 0.22, z: 10.50 },
      { kind: 'room', group: 'room', focusId: 'alpha', text: '알파룸', sub: '2,350×3,350', x: 9.82, y: 0.22, z: 13.30 },
      { kind: 'room', group: 'room', focusId: 'bed1', text: '침실1', sub: '4,100×2,700', x: 8.35, y: 0.22, z: 1.48 },
      { kind: 'room', group: 'room', focusId: 'bed2', text: '침실2', sub: '3,450×3,000', x: 9.28, y: 0.22, z: 4.55 },
      { kind: 'room', group: 'room', focusId: 'dress', text: '드레스룸', sub: '2,250×2,700', x: 1.23, y: 0.22, z: 6.90 },
      { kind: 'room', group: 'room', focusId: 'entry', text: '현관', sub: '1,850×1,700', x: 5.15, y: 0.22, z: 3.90 },
      { kind: 'room', group: 'detail', text: '욕실1', sub: '1,500×2,300', x: 5.32, y: 0.22, z: 6.10 },
      { kind: 'room', group: 'detail', text: '욕실2', sub: '1,600×2,300', x: 3.35, y: 0.22, z: 6.90 },
      { kind: 'room', group: 'detail', text: '다용도실', sub: '2,500×1,900', x: 9.80, y: 0.22, z: 7.20 },
      { kind: 'total', group: 'overall', text: '전체 폭 12,435 mm', x: 6.22, y: 0.06, z: 16.32 },
      { kind: 'dim', group: 'overall', text: '3,855', x: 1.92, y: 0.06, z: 15.60 },
      { kind: 'dim', group: 'overall', text: '4,690', x: 6.20, y: 0.06, z: 15.60 },
      { kind: 'dim', group: 'overall', text: '2,560', x: 9.82, y: 0.06, z: 15.60 },
      { kind: 'total', group: 'overall', text: '전체 깊이 15,110 mm', x: 13.75, y: 0.06, z: 7.55 }
    ],
    roomBounds: {
      living: [3.75, 8.55, 8.65, 15.20], kitchen: [7.30, 6.05, 12.55, 11.65],
      master: [0.0, 8.20, 3.98, 12.75], alpha: [8.40, 11.40, 12.55, 15.20],
      bed1: [6.05, 0.0, 10.65, 3.10], bed2: [7.30, 2.80, 11.25, 6.30],
      dress: [0.0, 5.30, 4.35, 8.48], entry: [3.15, 2.80, 6.35, 8.80]
    },
    roomNames: {
      living: '거실', kitchen: '주방 / 식당 · 다용도실', master: '안방 (확장)',
      alpha: '알파룸 (확장)', bed1: '침실 1', bed2: '침실 2',
      dress: '드레스룸 · 욕실 2', entry: '현관 · 욕실 1'
    },
    roomPresets: [
      { id: 'overview', name: '전체 조감', short: '전체', x: 6.22, y: 0.5, z: 7.75, r: 18.0, th: 0.26, ph: 0.88 },
      { id: 'living', name: '거실 & 아트월', short: '거실', x: 6.20, y: 0.9, z: 12.2, r: 5.2, th: -0.45, ph: 1.24 },
      { id: 'kitchen', name: '주방·식당', short: '주방', x: 9.80, y: 0.9, z: 9.85, r: 4.8, th: -0.35, ph: 1.20 },
      { id: 'master', name: '안방 (확장)', short: '안방', x: 1.92, y: 0.85, z: 10.5, r: 4.8, th: 0.62, ph: 1.20 },
      { id: 'alpha', name: '알파룸', short: '알파룸', x: 9.82, y: 0.85, z: 13.3, r: 4.0, th: -0.35, ph: 1.18 },
      { id: 'bed1', name: '침실1', short: '침실1', x: 8.35, y: 0.85, z: 1.48, r: 4.2, th: -0.35, ph: 1.18 },
      { id: 'bed2', name: '침실2', short: '침실2', x: 9.28, y: 0.85, z: 4.55, r: 4.2, th: -0.35, ph: 1.18 },
      { id: 'dress', name: '드레스룸·욕실2', short: '드레스룸', x: 1.9, y: 0.9, z: 6.9, r: 4.2, th: 0.35, ph: 1.12 },
      { id: 'entry', name: '현관·욕실1', short: '현관', x: 5.1, y: 0.9, z: 5.0, r: 4.4, th: 0.25, ph: 1.15 }
    ],
    photoZones: {
      overview:       { x: 6.22, y: 0.5, z: 7.75, r: 18.0, th: 0.26, ph: 0.88, fov: 44, ceil: false, label: '실사 조감' },
      living_art:     { x: 5.0, y: 1.18, z: 12.2, r: 3.1, th: 1.15, ph: 1.48, fov: 52, ceil: true, label: '거실 아트월 뷰' },
      ldk_view:       { x: 8.8, y: 1.25, z: 10.2, r: 4.4, th: -0.75, ph: 1.50, fov: 52, ceil: true, label: '거실→주방 LDK' },
      master_hotel:   { x: 1.5, y: 1.12, z: 10.4, r: 2.5, th: 0.72, ph: 1.44, fov: 54, ceil: true, label: '안방 호텔뷰' },
      kitchen_island: { x: 10.4, y: 1.22, z: 9.8, r: 2.8, th: -0.65, ph: 1.44, fov: 52, ceil: true, label: '주방 ㄷ자 뷰' },
      bed1_blue:      { x: 8.4, y: 1.15, z: 1.5, r: 2.5, th: -0.55, ph: 1.44, fov: 54, ceil: true, label: '침실1 뷰' }
    },
    roomDimSpecs: [
      { name: '거실 (확장)', size: '4,500 × 6,100', note: '남창 3,520×2,100 · 알파룸 통합 가능', preset: 'living' },
      { name: '주방 / 식당', size: '4,600 × 3,100', note: 'ㄷ자 주방 · 동창 1,500×650', preset: 'kitchen' },
      { name: '안방 (확장)', size: '3,600 × 4,100', note: '발코니 확장 통합 · 남창 2,220×2,100', preset: 'master' },
      { name: '알파룸 (확장)', size: '2,350 × 3,350', note: '남창 1,520×2,100 · 서재/홈짐 추천', preset: 'alpha' },
      { name: '침실 1 (확장)', size: '4,100 × 2,700', note: '동창 1,820×2,100', preset: 'bed1' },
      { name: '침실 2 (확장)', size: '3,450 × 3,000', note: '동창 1,820×2,100 · 붙박이장', preset: 'bed2' },
      { name: '드레스룸·파우더', size: '2,250 × 2,700', note: '양면 시스템장 + 파우더장', preset: 'dress' }
    ],
    defaultFurniture: [
      { type: 'rug_rect', name: '거실 러그', x: 6.20, z: 12.40, rot: 90, scaleX: 1.15, scaleZ: 1.05, color: '#787d85' },
      { type: 'sofa_l', name: 'L형 카우치 소파', x: 7.50, z: 12.40, rot: -90, color: '#394860' },
      { type: 'coffee_table', name: '유리 커피테이블', x: 6.10, z: 12.40, rot: 90, color: '#272a30' },
      { type: 'tv_console', name: '플로팅 TV 거실장', x: 4.25, z: 12.40, rot: 90, scaleX: 1.12, color: '#33363d' },
      { type: 'tv_wall', name: '삼성 Neo QLED 75인치 TV', x: 4.04, z: 12.40, rot: 90, color: '#111827' },
      { type: 'dining_set', name: '6인 마블 식탁세트', x: 8.55, z: 9.85, rot: 90, color: '#f3f2ee' },
      { type: 'rug_rect', name: '안방 베드 러그', x: 1.95, z: 10.40, rot: 0, scaleX: 0.95, scaleZ: 1.0, color: '#a8adb5' },
      { type: 'bed_king', name: '안방 킹 침대', x: 1.25, z: 10.35, rot: 90, color: '#4d5159' },
      { type: 'nightstand', name: '안방 협탁', x: 0.48, z: 9.05, rot: 90, color: '#272a30' },
      { type: 'nightstand', name: '안방 협탁', x: 0.48, z: 11.65, rot: 90, color: '#272a30' },
      { type: 'desk_l', name: '알파룸 ㄱ자 책상', x: 9.85, z: 13.85, rot: 180, color: '#e5e2dc' },
      { type: 'office_chair', name: '오피스 체어', x: 9.75, z: 13.25, rot: 0, color: '#272a30' },
      { type: 'bed_single', name: '침실1 싱글침대', x: 9.25, z: 1.15, rot: -90, color: '#284d85' },
      { type: 'desk', name: '침실1 책상', x: 7.35, z: 0.65, rot: 0, color: '#f3f2ee' },
      { type: 'bed_single', name: '침실2 싱글침대', x: 9.85, z: 4.25, rot: -90, color: '#2c3e5e' },
      { type: 'wardrobe', name: '침실2 붙박이장', x: 7.90, z: 4.00, rot: 90, scaleX: 0.95, color: '#ece9e2' },
      { type: 'washtower', name: 'LG 트롬 오브제 워시타워 25kg', x: 9.35, z: 6.95, rot: 0, color: '#d8d5cf' }
    ]
  },

  // ---------------------------------------------------------------------------
  // 4. 110A㎡ 확장형 (140세대 · 5m광폭거실 4.5Bay 대형 · 17.705m × 12.11m)
  // Official img1_4.jpg + PDF A-208 Exact Dimensions
  // ---------------------------------------------------------------------------
  '110A': {
    id: '110A',
    label: '110A',
    title: '110A㎡ 확장형',
    subtitle: '제일풍경채 검단Ⅳ 110A㎡ 확장형 · 5m 광폭거실 4.5Bay · 17.71m × 12.11m (140세대)',
    badge: '대형 · 140세대',
    cx: 8.85,
    cz: 6.05,
    ceilH: 2.30,
    overviewCam: { pos: [0.0, 0.5, 0.3], r: 18.6, th: 0.26, ph: 0.90 },
    fpStart: [9.2, 10.1],
    bounds: [0.15, 0.15, 17.55, 11.95],
    specCards: [
      { label: '전용 / 공급면적', value: '110.97 / 144.12㎡', accent: true },
      { label: '남측 전체 폭', value: '17,705 mm', accent: true },
      { label: '동측 전체 깊이', value: '12,110 mm', accent: false },
      { label: '특화 공간', value: '거실 5m · 팬트리 3개 · 대형드레스룸', accent: false }
    ],
    floors: [
      { x1: 0.0, z1: 8.09, x2: 3.505, z2: 12.11, mat: 'main' },       // 침실1 (확장)
      { x1: 3.505, z1: 8.09, x2: 6.685, z2: 12.11, mat: 'main' },     // 침실2 (확장)
      { x1: 6.685, z1: 2.55, x2: 11.865, z2: 12.11, mat: 'main' },    // 거실 + 주방/식당
      { x1: 11.865, z1: 8.09, x2: 15.125, z2: 12.11, mat: 'main' },   // 알파룸 (확장)
      { x1: 1.84, z1: 6.85, x2: 13.80, z2: 8.09, mat: 'main' },       // 복도
      { x1: 5.55, z1: 4.95, x2: 6.685, z2: 6.85, mat: 'main' },       // 주방팬트리1
      { x1: 11.865, z1: 5.20, x2: 13.80, z2: 6.85, mat: 'main' },     // 주방팬트리2
      { x1: 13.80, z1: 4.20, x2: 17.705, z2: 8.09, mat: 'main' },     // 안방 상단
      { x1: 15.125, z1: 8.09, x2: 17.705, z2: 9.60, mat: 'main' },    // 안방 확장 남측부
      { x1: 13.80, z1: 0.0, x2: 17.705, z2: 4.20, mat: 'main' },      // 대형 드레스룸
      // Tile / Wet
      { x1: 0.0, z1: 5.30, x2: 1.84, z2: 8.09, mat: 'bath', y: -0.04 },     // 욕실1
      { x1: 2.50, z1: 3.70, x2: 5.55, z2: 6.85, mat: 'entry', y: -0.02 },   // 현관 + 현관팬트리
      { x1: 4.20, z1: 1.05, x2: 8.20, z2: 3.70, mat: 'tile', y: -0.02 },    // 다용도실
      { x1: 11.28, z1: 0.0, x2: 13.80, z2: 2.35, mat: 'tile', y: -0.02 },   // 피난구 + 실외기실
      { x1: 11.865, z1: 2.35, x2: 13.80, z2: 5.20, mat: 'bath', y: -0.04 }  // 욕실2
    ],
    walls: [
      // South 4Bay Facade
      { x1: 0.0, z1: 12.11, x2: 3.505, z2: 12.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.80, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 3.505, z1: 12.11, x2: 6.685, z2: 12.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.68, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 6.685, z1: 12.11, x2: 11.865, z2: 12.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.80, width: 3.52, sill: 0.12, height: 2.08, type: 'window', railing: true }] },
      { x1: 11.865, z1: 12.11, x2: 15.125, z2: 12.11, t: 0.20, mat: 'ext', openings: [{ offset: 0.70, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 15.125, z1: 9.60, x2: 15.125, z2: 12.11, t: 0.20, mat: 'ext' },
      { x1: 15.125, z1: 9.60, x2: 17.705, z2: 9.60, t: 0.20, mat: 'ext', openings: [{ offset: 0.45, width: 1.52, sill: 0.20, height: 2.00, type: 'window', railing: true }] },
      // East Exterior (안방 + 대형드레스룸)
      { x1: 17.705, z1: 0.0, x2: 17.705, z2: 9.60, t: 0.20, mat: 'ext', openings: [{ offset: 4.50, width: 1.22, sill: 0.90, height: 1.10, type: 'window' }] },
      // North Exterior
      { x1: 13.80, z1: 0.0, x2: 17.705, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 1.35, width: 1.22, sill: 0.90, height: 1.10, type: 'window' }] },
      { x1: 12.44, z1: 0.0, x2: 13.80, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 0.18, width: 1.02, sill: 0.30, height: 1.75, type: 'window' }] },
      { x1: 11.28, z1: 0.0, x2: 12.44, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 0.12, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 11.28, z1: 0.0, x2: 11.28, z2: 2.55, t: 0.20, mat: 'ext' },
      { x1: 8.20, z1: 2.55, x2: 11.28, z2: 2.55, t: 0.20, mat: 'ext', openings: [{ offset: 0.95, width: 0.90, sill: 1.05, height: 0.65, type: 'window' }] },
      { x1: 8.20, z1: 1.05, x2: 8.20, z2: 2.55, t: 0.20, mat: 'ext' },
      { x1: 4.20, z1: 1.05, x2: 8.20, z2: 1.05, t: 0.20, mat: 'ext', openings: [{ offset: 2.60, width: 0.85, sill: 1.05, height: 0.70, type: 'window' }] },
      { x1: 4.20, z1: 1.05, x2: 4.20, z2: 3.70, t: 0.20, mat: 'ext' },
      // West Exterior (현관 + 욕실1 + 침실1)
      { x1: 3.70, z1: 3.70, x2: 4.20, z2: 3.70, t: 0.20, mat: 'ext' },
      { x1: 3.70, z1: 3.70, x2: 3.70, z2: 5.10, t: 0.20, mat: 'ext', openings: [{ offset: 0.15, width: 1.12, sill: 0, height: 2.15, type: 'door', swing: -1, hinge: 'end' }] },
      { x1: 2.50, z1: 5.10, x2: 3.70, z2: 5.10, t: 0.20, mat: 'ext' },
      { x1: 2.50, z1: 5.10, x2: 2.50, z2: 5.30, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 5.30, x2: 2.50, z2: 5.30, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 5.30, x2: 0.0, z2: 12.11, t: 0.20, mat: 'ext' },
      // Interior partitions
      { x1: 0.0, z1: 8.09, x2: 3.505, z2: 8.09, t: 0.14, openings: [{ offset: 2.38, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1, hinge: 'end' }] },
      { x1: 3.505, z1: 8.09, x2: 6.685, z2: 8.09, t: 0.14, openings: [{ offset: 2.10, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1, hinge: 'end' }] },
      { x1: 3.505, z1: 8.09, x2: 3.505, z2: 12.11, t: 0.14 },
      { x1: 6.685, z1: 8.09, x2: 6.685, z2: 12.11, t: 0.14 },
      { x1: 11.865, z1: 8.09, x2: 11.865, z2: 12.11, t: 0.14 },
      { x1: 11.865, z1: 8.09, x2: 15.125, z2: 8.09, t: 0.14, openings: [{ offset: 0.15, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] }, // 알파룸 문
      { x1: 1.84, z1: 5.30, x2: 1.84, z2: 8.09, t: 0.12, openings: [{ offset: 1.85, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: -1, hinge: 'end' }] }, // 욕실1 문
      { x1: 3.70, z1: 5.10, x2: 3.70, z2: 6.85, t: 0.10, openings: [{ offset: 0.45, width: 0.80, sill: 0, height: 2.10, type: 'door', swing: -1 }] }, // 현관팬트리 문
      { x1: 3.70, z1: 6.85, x2: 5.55, z2: 6.85, t: 0.08, openings: [{ offset: 0.18, width: 1.48, sill: 0, height: 2.16, type: 'slider' }] }, // 현관 3연동 중문
      { x1: 5.55, z1: 3.70, x2: 5.55, z2: 6.85, t: 0.12, openings: [{ offset: 0.15, width: 0.85, sill: 0, height: 2.10, type: 'door', swing: 1 }] }, // 현관->주방/다용도실 스윙도어
      { x1: 5.55, z1: 4.95, x2: 6.685, z2: 4.95, t: 0.10 }, // 주방팬트리1 북벽
      { x1: 5.55, z1: 6.85, x2: 6.685, z2: 6.85, t: 0.12 }, // 주방팬트리1 남벽 (복도 가구알판)
      { x1: 6.685, z1: 4.95, x2: 6.685, z2: 6.85, t: 0.10, openings: [{ offset: 0.25, width: 1.35, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리1 문 (동측 주방향)
      { x1: 4.20, z1: 3.70, x2: 8.20, z2: 3.70, t: 0.12, openings: [{ offset: 1.48, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1 }] }, // 다용도실 문
      { x1: 11.865, z1: 2.35, x2: 11.865, z2: 6.85, t: 0.14 },
      { x1: 11.865, z1: 5.20, x2: 13.80, z2: 5.20, t: 0.12 },
      { x1: 11.865, z1: 6.85, x2: 13.80, z2: 6.85, t: 0.10, openings: [{ offset: 0.25, width: 1.35, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리2 문 (남측)
      { x1: 13.80, z1: 0.0, x2: 13.80, z2: 8.09, t: 0.14, openings: [{ offset: 1.45, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: 1 }, { offset: 3.25, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: -1 }, { offset: 6.95, width: 0.95, sill: 0, height: 2.12, type: 'door', swing: 1, hinge: 'end' }] },
      { x1: 13.80, z1: 4.20, x2: 17.705, z2: 4.20, t: 0.10, openings: [{ offset: 0.55, width: 2.80, sill: 0, height: 2.15, type: 'slider' }] }, // 안방 슬라이딩 4도어
      { x1: 12.44, z1: 0.0, x2: 12.44, z2: 2.35, t: 0.12 },
      { x1: 11.28, z1: 2.35, x2: 13.80, z2: 2.35, t: 0.14 }
    ],
    accents: [
      { kind: 'art', x: 11.75, z: 10.10, w: 0.03, d: 3.80 },
      { kind: 'greige', x: 17.58, z: 6.80, w: 0.025, d: 4.90, arches: [5.0, 6.2, 7.4, 8.6] },
      { kind: 'blue', x: 0.12, z: 10.10, w: 0.025, d: 3.70 }
    ],
    ceilings: {
      w: 17.71, d: 12.11,
      trays: [
        { cx: 9.28, cz: 9.65, w: 3.80, d: 3.30 },
        { cx: 9.28, cz: 5.20, w: 3.40, d: 2.40 }
      ]
    },
    builtIns: [
      // 대형 ㄷ자 주방 + 미니싱크 아일랜드
      { kind: 'counter', x: 9.75, z: 2.95, w: 3.10, d: 0.65, sink: [9.75, 2.95] },
      { kind: 'counter', x: 7.45, z: 4.10, w: 0.68, d: 2.25, cooktop: [7.45, 4.10] },
      { kind: 'counter', x: 8.85, z: 4.85, w: 2.60, d: 0.78, sink: [9.65, 4.85] },
      { kind: 'upper_mirror', x: 9.75, z: 2.78, w: 2.90, d: 0.34 },
      { kind: 'hood', x: 7.35, z: 4.10, w: 0.42, d: 0.70 },
      { kind: 'fridge_bank', x: 11.45, z: 4.55, w: 0.66, d: 2.25, faceDir: -1 },
      { kind: 'ac_out', x: 13.12, z: 0.95 },
      { kind: 'hatch', x: 11.86, z: 1.10 },
      { kind: 'pantry', x: 6.12, z: 5.90, w: 0.95, d: 1.55, dark: true, openSide: 'E' },
      { kind: 'pantry', x: 12.82, z: 6.02, w: 1.65, d: 1.35, dark: true, openSide: 'S' },
      { kind: 'pantry', x: 3.10, z: 5.95, w: 0.95, d: 1.40, dark: false, openSide: 'E' },
      { kind: 'shoe', x: 5.25, z: 5.10, w: 0.38, d: 1.65 },
      { kind: 'bath_tub', x: 0.92, z: 6.70, w: 1.60, d: 2.40, orient: 'W' },
      { kind: 'bath_shower', x: 12.82, z: 3.78, w: 1.65, d: 2.45, orient: 'W' },
      { kind: 'powder', x: 14.30, z: 3.60, rot: 0 },
      { kind: 'closet', x: 17.35, z: 2.10, w: 0.45, d: 3.60 },
      { kind: 'closet', x: 15.85, z: 1.95, w: 0.52, d: 2.20 },
      { kind: 'closet', x: 14.22, z: 1.65, w: 0.45, d: 2.60 }
    ],
    curtains: [
      { x1: 0.20, x2: 3.32, z: 11.90, axis: 'x', dir: -1 },
      { x1: 3.70, x2: 6.50, z: 11.90, axis: 'x', dir: -1 },
      { x1: 6.90, x2: 11.65, z: 11.90, axis: 'x', dir: -1 },
      { x1: 12.05, x2: 14.95, z: 11.90, axis: 'x', dir: -1 },
      { x1: 15.30, x2: 17.50, z: 9.40, axis: 'x', dir: -1 }
    ],
    pendant: { x: 9.25, z: 6.35 },
    downlights: [[7.8, 8.6], [10.7, 8.6], [7.8, 10.9], [10.7, 10.9], [8.2, 4.8], [10.4, 4.8], [15.0, 5.6], [16.6, 5.6], [16.3, 8.2], [1.7, 10.1], [5.1, 10.1], [13.5, 10.1]],
    pointLights: [[9.28, 9.6, 0.50], [9.28, 5.4, 0.45], [16.0, 6.8, 0.44], [1.75, 10.1, 0.35], [5.1, 10.1, 0.35], [13.5, 10.1, 0.35], [15.8, 2.1, 0.34]],
    cadLines: [
      [0.0, 13.18, 17.705, 13.18, true],
      [0.0, 12.62, 3.505, 12.62, false], [3.505, 12.62, 6.685, 12.62, false], [6.685, 12.62, 11.865, 12.62, false], [11.865, 12.62, 15.125, 12.62, false], [15.125, 12.62, 17.705, 12.62, false],
      [18.75, 0.0, 18.75, 12.11, true],
      [-1.05, 5.30, -1.05, 12.11, true]
    ],
    roomRulers: [
      { id: 'bed1', name: '침실1', x1: 0.14, z1: 8.22, x2: 3.38, z2: 11.96, wMm: 3300, dMm: 3850 },
      { id: 'bed2', name: '침실2', x1: 3.62, z1: 8.22, x2: 6.56, z2: 11.96, wMm: 3000, dMm: 3850 },
      { id: 'living', name: '거실', x1: 6.82, z1: 7.10, x2: 11.72, z2: 11.96, wMm: 5000, dMm: 4950 },
      { id: 'kitchen', name: '주방/식당', x1: 6.82, z1: 2.70, x2: 11.72, z2: 6.95, wMm: 4900, dMm: 4250 },
      { id: 'alpha', name: '알파룸', x1: 11.98, z1: 8.22, x2: 15.00, z2: 11.96, wMm: 3000, dMm: 3850 },
      { id: 'master', name: '안방', x1: 13.94, z1: 4.35, x2: 17.56, z2: 9.46, wMm: 3600, dMm: 5100 },
      { id: 'dress', name: '대형드레스룸', x1: 13.94, z1: 0.14, x2: 17.56, z2: 4.08, wMm: 3600, dMm: 3950 },
      { id: 'util', name: '다용도실', x1: 4.34, z1: 1.18, x2: 8.06, z2: 3.56, wMm: 3700, dMm: 2450 }
    ],
    labels: [
      { kind: 'room', group: 'room', focusId: 'living', text: '거실(5m광폭)', sub: '5,000×4,950', x: 9.28, y: 0.22, z: 9.85 },
      { kind: 'room', group: 'room', focusId: 'kitchen', text: '주방/식당', sub: '4,900×4,250', x: 9.28, y: 0.22, z: 5.10 },
      { kind: 'room', group: 'room', focusId: 'master', text: '안방(확장)', sub: '3,600×5,100', x: 15.85, y: 0.22, z: 6.45 },
      { kind: 'room', group: 'room', focusId: 'dress', text: '대형드레스룸', sub: '3,600×3,950', x: 15.85, y: 0.22, z: 2.10 },
      { kind: 'room', group: 'room', focusId: 'alpha', text: '알파룸', sub: '3,000×3,850', x: 13.50, y: 0.22, z: 10.10 },
      { kind: 'room', group: 'room', focusId: 'bed2', text: '침실2', sub: '3,000×3,850', x: 5.10, y: 0.22, z: 10.10 },
      { kind: 'room', group: 'room', focusId: 'bed1', text: '침실1', sub: '3,300×3,850', x: 1.75, y: 0.22, z: 10.10 },
      { kind: 'room', group: 'room', focusId: 'entry', text: '현관', sub: '1,850×3,100', x: 4.62, y: 0.22, z: 5.30 },
      { kind: 'room', group: 'detail', text: '다용도실', sub: '3,700×2,450', x: 6.20, y: 0.22, z: 2.35 },
      { kind: 'room', group: 'detail', text: '주방팬트리2', sub: '1,900×1,650', x: 12.82, y: 0.22, z: 6.02 },
      { kind: 'room', group: 'detail', text: '욕실1', sub: '1,600×2,300', x: 0.92, y: 0.22, z: 6.70 },
      { kind: 'room', group: 'detail', text: '욕실2', sub: '1,650×2,450', x: 12.82, y: 0.22, z: 3.78 },
      { kind: 'total', group: 'overall', text: '전체 폭 17,705 mm', x: 8.85, y: 0.06, z: 13.36 },
      { kind: 'dim', group: 'overall', text: '3,505', x: 1.75, y: 0.06, z: 12.62 },
      { kind: 'dim', group: 'overall', text: '3,180', x: 5.10, y: 0.06, z: 12.62 },
      { kind: 'dim', group: 'overall', text: '5,180', x: 9.28, y: 0.06, z: 12.62 },
      { kind: 'dim', group: 'overall', text: '3,260', x: 13.50, y: 0.06, z: 12.62 },
      { kind: 'total', group: 'overall', text: '전체 깊이 12,110 mm', x: 19.05, y: 0.06, z: 6.05 }
    ],
    roomBounds: {
      living: [6.55, 6.70, 12.00, 12.20], kitchen: [4.10, 1.00, 13.90, 7.10],
      master: [13.70, 4.10, 17.80, 9.75], dress: [11.75, 0.0, 17.80, 5.30],
      alpha: [11.75, 7.95, 15.25, 12.20], bed2: [3.40, 7.95, 6.80, 12.20],
      bed1: [0.0, 7.95, 3.60, 12.20], entry: [0.0, 3.60, 6.80, 8.20]
    },
    roomNames: {
      living: '거실 (5m 광폭)', kitchen: '주방 / 식당 · 다용도실', master: '안방 (확장)',
      dress: '대형 드레스룸 · 욕실 2', alpha: '알파룸 (확장)', bed2: '침실 2',
      bed1: '침실 1', entry: '현관 · 팬트리 · 욕실 1'
    },
    roomPresets: [
      { id: 'overview', name: '전체 조감', short: '전체', x: 8.85, y: 0.5, z: 6.35, r: 18.6, th: 0.26, ph: 0.90 },
      { id: 'living', name: '거실 (5m 광폭)', short: '거실', x: 9.28, y: 0.9, z: 9.8, r: 5.4, th: -0.42, ph: 1.24 },
      { id: 'kitchen', name: '주방·아일랜드', short: '주방', x: 9.28, y: 0.9, z: 5.0, r: 5.2, th: 0.22, ph: 1.20 },
      { id: 'master', name: '안방 (확장)', short: '안방', x: 15.8, y: 0.85, z: 6.6, r: 5.0, th: -0.58, ph: 1.20 },
      { id: 'dress', name: '대형 드레스룸', short: '드레스룸', x: 15.8, y: 0.9, z: 2.1, r: 4.5, th: -0.45, ph: 1.15 },
      { id: 'alpha', name: '알파룸', short: '알파룸', x: 13.5, y: 0.85, z: 10.1, r: 4.3, th: -0.35, ph: 1.18 },
      { id: 'bed2', name: '침실2', short: '침실2', x: 5.1, y: 0.85, z: 10.1, r: 4.3, th: 0.30, ph: 1.18 },
      { id: 'bed1', name: '침실1', short: '침실1', x: 1.75, y: 0.85, z: 10.1, r: 4.3, th: 0.45, ph: 1.18 },
      { id: 'entry', name: '현관·욕실1', short: '현관', x: 4.2, y: 0.9, z: 5.5, r: 4.8, th: 0.30, ph: 1.15 }
    ],
    photoZones: {
      overview:       { x: 8.85, y: 0.5, z: 6.35, r: 18.6, th: 0.26, ph: 0.90, fov: 44, ceil: false, label: '실사 조감' },
      living_art:     { x: 10.4, y: 1.18, z: 9.8, r: 3.4, th: -1.18, ph: 1.48, fov: 52, ceil: true, label: '거실 5m 아트월' },
      ldk_view:       { x: 9.2, y: 1.25, z: 5.5, r: 5.8, th: 0.05, ph: 1.50, fov: 52, ceil: true, label: '거실→주방 LDK' },
      master_hotel:   { x: 16.0, y: 1.12, z: 6.5, r: 2.8, th: -0.75, ph: 1.44, fov: 54, ceil: true, label: '안방 호텔뷰' },
      kitchen_island: { x: 9.2, y: 1.22, z: 4.2, r: 3.0, th: 0.55, ph: 1.44, fov: 52, ceil: true, label: '주방 아일랜드' },
      bed1_blue:      { x: 2.0, y: 1.15, z: 10.1, r: 2.5, th: 0.65, ph: 1.44, fov: 54, ceil: true, label: '침실1 뷰' }
    },
    roomDimSpecs: [
      { name: '거실 (5m 광폭)', size: '5,000 × 4,950', note: '남창 3,520×2,100 · 알파룸 통합 가능', preset: 'living' },
      { name: '주방 / 식당', size: '4,900 × 4,250', note: 'ㄷ자 주방 + 미니싱크 · 팬트리 2개', preset: 'kitchen' },
      { name: '안방 (확장)', size: '3,600 × 5,100', note: '동·남 양면채광 · 대형 드레스룸 직결', preset: 'master' },
      { name: '대형 드레스룸', size: '3,600 × 3,950', note: '아일랜드+3면 시스템장 · 북창 채광', preset: 'dress' },
      { name: '알파룸 (확장)', size: '3,000 × 3,850', note: '남창 1,820×2,100 · 거실 통합 가능', preset: 'alpha' },
      { name: '침실 1 (확장)', size: '3,300 × 3,850', note: '남창 1,820×2,100 · 붙박이장', preset: 'bed1' },
      { name: '침실 2 (확장)', size: '3,000 × 3,850', note: '남창 1,820×2,100', preset: 'bed2' },
      { name: '다용도실', size: '3,700 × 2,450', note: '초대형 세탁실 · 현관 직통 스윙도어', preset: 'kitchen' }
    ],
    defaultFurniture: [
      { type: 'rug_rect', name: '거실 대형 러그', x: 9.28, z: 9.95, rot: 90, scaleX: 1.25, scaleZ: 1.15, color: '#787d85' },
      { type: 'sofa_corner', name: '코너형 대형 소파', x: 7.90, z: 9.95, rot: 90, color: '#394860' },
      { type: 'coffee_table', name: '유리 커피테이블', x: 9.45, z: 9.95, rot: 90, color: '#272a30' },
      { type: 'tv_console', name: '플로팅 TV 거실장', x: 11.45, z: 9.95, rot: -90, scaleX: 1.15, color: '#33363d' },
      { type: 'tv_85', name: '삼성 Neo QLED 85인치 TV', x: 11.68, z: 9.95, rot: -90, color: '#111827' },
      { type: 'dining_set', name: '6인 마블 식탁세트', x: 9.25, z: 6.35, rot: 0, scaleX: 1.1, color: '#f3f2ee' },
      { type: 'bed_family', name: '안방 라지킹 침대', x: 16.35, z: 6.35, rot: -90, color: '#4d5159' },
      { type: 'nightstand', name: '안방 협탁', x: 17.20, z: 4.88, rot: -90, color: '#272a30' },
      { type: 'nightstand', name: '안방 협탁', x: 17.20, z: 7.82, rot: -90, color: '#272a30' },
      { type: 'lounge_chair', name: '안방 창가 체어', x: 16.35, z: 8.85, rot: 180, color: '#d6cfc2' },
      { type: 'desk_l', name: '알파룸 ㄱ자 책상', x: 13.85, z: 10.65, rot: 180, color: '#e5e2dc' },
      { type: 'office_chair', name: '오피스 체어', x: 13.75, z: 10.05, rot: 0, color: '#272a30' },
      { type: 'bed_single', name: '침실2 슈퍼싱글', x: 4.35, z: 10.65, rot: 180, color: '#2c3e5e' },
      { type: 'desk', name: '침실2 책상', x: 6.15, z: 9.75, rot: -90, color: '#d6d8dc' },
      { type: 'bed_queen', name: '침실1 퀸 침대', x: 1.20, z: 10.60, rot: 180, color: '#284d85' },
      { type: 'wardrobe', name: '침실1 붙박이장', x: 1.05, z: 8.55, rot: 0, color: '#ece9e2' },
      { type: 'washtower', name: 'LG 트롬 오브제 워시타워 25kg', x: 5.20, z: 1.85, rot: 0, color: '#d8d5cf' }
    ]
  },

  // ---------------------------------------------------------------------------
  // 5. 110B㎡ 확장형 (138세대 · 5m광폭거실 4Bay + 초대형 알파룸 · 15.41m × 13.86m)
  // Official img1_5.jpg + PDF A-210 Exact Dimensions
  // ---------------------------------------------------------------------------
  '110B': {
    id: '110B',
    label: '110B',
    title: '110B㎡ 확장형',
    subtitle: '제일풍경채 검단Ⅳ 110B㎡ 확장형 · 5m 광폭 4Bay + 대형알파룸 · 15.41m × 13.86m (138세대)',
    badge: '4Bay대형 · 138세대',
    cx: 7.705,
    cz: 6.93,
    ceilH: 2.30,
    overviewCam: { pos: [0.0, 0.5, 0.3], r: 18.4, th: 0.28, ph: 0.90 },
    fpStart: [6.5, 11.4],
    bounds: [0.15, 0.15, 15.26, 13.70],
    specCards: [
      { label: '전용 / 공급면적', value: '110.91 / 144.83㎡', accent: true },
      { label: '남측 전체 폭', value: '15,410 mm', accent: true },
      { label: '서측 전체 깊이', value: '13,860 mm', accent: false },
      { label: '특화 공간', value: '거실 5m · 알파룸 3.7m · 팬트리 3개', accent: false }
    ],
    floors: [
      { x1: 2.285, z1: 0.0, x2: 6.245, z2: 3.68, mat: 'main' },      // 대형 알파룸 (확장)
      { x1: 0.0, z1: 1.50, x2: 1.88, z2: 6.89, mat: 'main' },        // 드레스룸 & 파우더장
      { x1: 0.0, z1: 6.89, x2: 3.905, z2: 12.24, mat: 'main' },      // 안방 (확장 5.1m 깊이!)
      { x1: 3.905, z1: 4.365, x2: 5.10, z2: 8.50, mat: 'main' },     // 주방팬트리 1 & 2
      { x1: 5.10, z1: 3.68, x2: 10.60, z2: 8.50, mat: 'main' },      // 주방/식당
      { x1: 3.905, z1: 7.20, x2: 9.125, z2: 13.86, mat: 'main' },    // 거실 (5m 광폭)
      { x1: 9.125, z1: 8.50, x2: 13.56, z2: 9.84, mat: 'main' },     // 복도
      { x1: 9.125, z1: 9.84, x2: 15.41, z2: 13.86, mat: 'main' },    // 침실2 + 침실1
      // Tile / Wet
      { x1: 0.0, z1: 0.0, x2: 2.285, z2: 1.50, mat: 'tile', y: -0.02 },      // 하향식 피난구
      { x1: 1.88, z1: 4.365, x2: 3.905, z2: 6.89, mat: 'bath', y: -0.04 },   // 욕실2
      { x1: 10.60, z1: 2.15, x2: 13.80, z2: 4.35, mat: 'tile', y: -0.02 },   // 다용도실 + 실외기실
      { x1: 10.60, z1: 4.35, x2: 13.80, z2: 8.50, mat: 'entry', y: -0.02 },  // 현관 + 현관팬트리
      { x1: 13.56, z1: 7.05, x2: 15.41, z2: 9.84, mat: 'bath', y: -0.04 }    // 욕실1
    ],
    walls: [
      // North Exterior
      { x1: 0.0, z1: 0.0, x2: 2.285, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 0.65, width: 0.92, sill: 0.95, height: 1.00, type: 'window' }] },
      { x1: 2.285, z1: 0.0, x2: 6.245, z2: 0.0, t: 0.20, mat: 'ext', openings: [{ offset: 1.05, width: 1.82, sill: 0.85, height: 1.15, type: 'window' }] },
      { x1: 6.245, z1: 0.0, x2: 6.245, z2: 3.68, t: 0.20, mat: 'ext' },
      { x1: 6.245, z1: 3.68, x2: 10.60, z2: 3.68, t: 0.20, mat: 'ext', openings: [{ offset: 1.45, width: 1.20, sill: 1.05, height: 0.65, type: 'window' }] },
      { x1: 10.60, z1: 2.15, x2: 10.60, z2: 3.68, t: 0.20, mat: 'ext' },
      { x1: 10.60, z1: 2.15, x2: 12.20, z2: 2.15, t: 0.20, mat: 'ext', openings: [{ offset: 0.35, width: 0.85, sill: 1.05, height: 0.70, type: 'window' }] },
      { x1: 12.20, z1: 2.15, x2: 13.80, z2: 2.15, t: 0.20, mat: 'ext', openings: [{ offset: 0.28, width: 1.02, sill: 0.30, height: 1.75, type: 'window' }] },
      // East Exterior
      { x1: 13.80, z1: 2.15, x2: 13.80, z2: 7.05, t: 0.20, mat: 'ext', openings: [{ offset: 3.15, width: 1.12, sill: 0, height: 2.15, type: 'door' }] },
      { x1: 13.80, z1: 7.05, x2: 15.41, z2: 7.05, t: 0.20, mat: 'ext' },
      { x1: 15.41, z1: 7.05, x2: 15.41, z2: 13.86, t: 0.20, mat: 'ext' },
      // South 4Bay Facade
      { x1: 12.205, z1: 13.86, x2: 15.41, z2: 13.86, t: 0.20, mat: 'ext', openings: [{ offset: 0.68, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 9.125, z1: 13.86, x2: 12.205, z2: 13.86, t: 0.20, mat: 'ext', openings: [{ offset: 0.62, width: 1.82, sill: 0.25, height: 1.95, type: 'window', railing: true }] },
      { x1: 3.905, z1: 13.86, x2: 9.125, z2: 13.86, t: 0.20, mat: 'ext', openings: [{ offset: 0.85, width: 3.52, sill: 0.12, height: 2.08, type: 'window', railing: true }] },
      { x1: 3.905, z1: 12.24, x2: 3.905, z2: 13.86, t: 0.20, mat: 'ext' },
      { x1: 0.0, z1: 12.24, x2: 3.905, z2: 12.24, t: 0.20, mat: 'ext', openings: [{ offset: 0.85, width: 2.22, sill: 0.18, height: 2.02, type: 'window', railing: true }] },
      // West Exterior (안방 + 드레스룸 + 피난구)
      { x1: 0.0, z1: 0.0, x2: 0.0, z2: 12.24, t: 0.20, mat: 'ext', openings: [{ offset: 3.40, width: 1.22, sill: 0.90, height: 1.10, type: 'window' }] },
      // Interior partitions
      { x1: 0.0, z1: 1.50, x2: 2.285, z2: 1.50, t: 0.14, openings: [{ offset: 0.65, width: 0.80, sill: 0, height: 2.08, type: 'door', swing: -1, hinge: 'end' }] },
      { x1: 2.285, z1: 0.0, x2: 2.285, z2: 3.68, t: 0.14, openings: [{ offset: 2.72, width: 0.85, sill: 0, height: 2.12, type: 'door', swing: 1, hinge: 'end' }] }, // 드레스룸->알파룸 문
      { x1: 1.88, z1: 3.68, x2: 6.245, z2: 3.68, t: 0.14, openings: [{ offset: 3.35, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1, hinge: 'end' }] }, // 알파룸 주방향 문
      { x1: 1.88, z1: 4.365, x2: 3.905, z2: 4.365, t: 0.14 },
      { x1: 1.88, z1: 4.365, x2: 1.88, z2: 6.89, t: 0.12, openings: [{ offset: 1.65, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] }, // 욕실2 문
      { x1: 3.905, z1: 3.68, x2: 3.905, z2: 8.50, t: 0.14 },
      { x1: 3.905, z1: 8.50, x2: 3.905, z2: 12.24, t: 0.16, openings: [{ offset: 0.08, width: 0.95, sill: 0, height: 2.12, type: 'door', swing: -1 }] }, // 안방 문
      { x1: 1.88, z1: 6.89, x2: 3.905, z2: 6.89, t: 0.14 },
      { x1: 0.0, z1: 6.89, x2: 1.88, z2: 6.89, t: 0.10, openings: [{ offset: 0.25, width: 1.38, sill: 0, height: 2.15, type: 'arch' }] }, // 안방-드레스룸
      { x1: 5.10, z1: 4.365, x2: 5.10, z2: 6.89, t: 0.10, openings: [{ offset: 0.55, width: 1.15, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리2
      { x1: 5.10, z1: 6.89, x2: 5.10, z2: 8.50, t: 0.10, openings: [{ offset: 0.25, width: 1.05, sill: 0, height: 2.12, type: 'slider' }] }, // 주방팬트리1
      { x1: 3.905, z1: 6.89, x2: 5.10, z2: 6.89, t: 0.10 },
      { x1: 3.905, z1: 8.50, x2: 5.10, z2: 8.50, t: 0.12 },
      { x1: 10.60, z1: 5.55, x2: 10.60, z2: 8.50, t: 0.12 },
      { x1: 12.20, z1: 2.15, x2: 12.20, z2: 3.45, t: 0.12 },
      { x1: 12.20, z1: 3.45, x2: 13.80, z2: 3.45, t: 0.12, openings: [{ offset: 0.30, width: 0.75, sill: 0, height: 2.05, type: 'door', swing: -1 }] },
      { x1: 10.60, z1: 4.35, x2: 13.80, z2: 4.35, t: 0.12, openings: [{ offset: 0.15, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: 1 }] }, // 다용도실 문 (서측 주방향)
      { x1: 11.85, z1: 4.35, x2: 11.85, z2: 5.55, t: 0.10, openings: [{ offset: 0.15, width: 0.88, sill: 0, height: 2.10, type: 'door', swing: -1 }] }, // 현관->주방/다용도실 스윙도어
      { x1: 11.85, z1: 5.55, x2: 11.85, z2: 8.50, t: 0.10, openings: [{ offset: 0.70, width: 0.85, sill: 0, height: 2.10, type: 'door', swing: -1 }] }, // 현관팬트리 문
      { x1: 10.60, z1: 5.55, x2: 11.85, z2: 5.55, t: 0.10 },
      { x1: 10.60, z1: 8.50, x2: 11.85, z2: 8.50, t: 0.12 },
      { x1: 11.85, z1: 8.50, x2: 13.56, z2: 8.50, t: 0.08, openings: [{ offset: 0.14, width: 1.44, sill: 0, height: 2.16, type: 'slider' }] }, // 현관 3연동 중문
      { x1: 13.56, z1: 7.05, x2: 13.56, z2: 9.84, t: 0.12, openings: [{ offset: 1.90, width: 0.75, sill: 0, height: 2.08, type: 'door', swing: 1, hinge: 'end' }] }, // 욕실1 문
      { x1: 9.125, z1: 9.84, x2: 9.125, z2: 13.86, t: 0.14 },
      { x1: 12.205, z1: 9.84, x2: 12.205, z2: 13.86, t: 0.14 },
      { x1: 9.125, z1: 9.84, x2: 12.205, z2: 9.84, t: 0.14, openings: [{ offset: 0.20, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] },
      { x1: 12.205, z1: 9.84, x2: 15.41, z2: 9.84, t: 0.14, openings: [{ offset: 0.20, width: 0.90, sill: 0, height: 2.12, type: 'door', swing: -1 }] }
    ],
    accents: [
      { kind: 'art', x: 9.02, z: 11.85, w: 0.03, d: 3.85 },
      { kind: 'greige', x: 0.12, z: 9.55, w: 0.025, d: 5.10, arches: [7.6, 8.8, 10.0, 11.2] },
      { kind: 'blue', x: 12.32, z: 11.85, w: 0.025, d: 3.80 }
    ],
    ceilings: {
      w: 15.41, d: 13.86,
      trays: [
        { cx: 6.52, cz: 11.35, w: 3.80, d: 3.40 },
        { cx: 7.45, cz: 6.60, w: 3.40, d: 2.40 }
      ]
    },
    builtIns: [
      // 대형 ㄷ자 주방 + 미니싱크 아일랜드
      { kind: 'counter', x: 7.90, z: 4.10, w: 3.20, d: 0.65, sink: [7.90, 4.10] },
      { kind: 'counter', x: 5.52, z: 5.20, w: 0.68, d: 2.25, cooktop: [5.52, 5.20] },
      { kind: 'counter', x: 7.05, z: 6.02, w: 2.55, d: 0.78, sink: [7.80, 6.02] },
      { kind: 'upper_mirror', x: 7.90, z: 3.92, w: 3.00, d: 0.34 },
      { kind: 'hood', x: 5.42, z: 5.20, w: 0.42, d: 0.70 },
      { kind: 'fridge_bank', x: 10.18, z: 6.35, w: 0.66, d: 2.25, faceDir: -1 },
      { kind: 'ac_out', x: 13.00, z: 2.75 },
      { kind: 'hatch', x: 1.15, z: 0.75 },
      { kind: 'pantry', x: 4.50, z: 5.65, w: 0.95, d: 2.10, dark: true, openSide: 'E' },
      { kind: 'pantry', x: 4.50, z: 7.70, w: 0.95, d: 1.35, dark: true, openSide: 'E' },
      { kind: 'pantry', x: 11.22, z: 7.02, w: 1.00, d: 2.40, dark: false, openSide: 'E' },
      { kind: 'shoe', x: 13.48, z: 6.25, w: 0.38, d: 1.85 },
      { kind: 'bath_tub', x: 14.48, z: 8.45, w: 1.65, d: 2.45, orient: 'E' },
      { kind: 'bath_shower', x: 2.90, z: 5.62, w: 1.80, d: 2.30, orient: 'E' },
      { kind: 'powder', x: 0.36, z: 6.20, rot: 0 },
      { kind: 'closet', x: 0.33, z: 3.80, w: 0.44, d: 3.60 },
      { kind: 'closet', x: 1.56, z: 3.20, w: 0.44, d: 2.40 }
    ],
    curtains: [
      { x1: 0.20, x2: 3.70, z: 12.02, axis: 'x', dir: -1 },
      { x1: 4.10, x2: 8.92, z: 13.65, axis: 'x', dir: -1 },
      { x1: 9.30, x2: 12.02, z: 13.65, axis: 'x', dir: -1 },
      { x1: 12.38, x2: 15.22, z: 13.65, axis: 'x', dir: -1 }
    ],
    pendant: { x: 7.45, z: 7.55 },
    downlights: [[5.2, 9.8], [7.8, 9.8], [5.2, 12.4], [7.8, 12.4], [6.6, 5.2], [8.8, 5.2], [1.2, 8.2], [2.7, 8.2], [1.2, 10.8], [2.7, 10.8], [10.6, 11.8], [13.8, 11.8], [4.2, 1.8]],
    pointLights: [[6.5, 11.2, 0.50], [7.5, 6.2, 0.45], [1.95, 9.6, 0.44], [10.6, 11.8, 0.35], [13.8, 11.8, 0.35], [4.2, 1.8, 0.38]],
    cadLines: [
      [0.0, 14.95, 15.41, 14.95, true],
      [0.0, 14.38, 3.905, 14.38, false], [3.905, 14.38, 9.125, 14.38, false], [9.125, 14.38, 12.205, 14.38, false], [12.205, 14.38, 15.41, 14.38, false],
      [-1.15, 0.0, -1.15, 13.86, true],
      [16.45, 7.05, 16.45, 13.86, true]
    ],
    roomRulers: [
      { id: 'master', name: '안방', x1: 0.14, z1: 7.02, x2: 3.78, z2: 12.10, wMm: 3600, dMm: 5100 },
      { id: 'living', name: '거실', x1: 4.04, z1: 8.65, x2: 8.98, z2: 13.70, wMm: 5000, dMm: 5100 },
      { id: 'kitchen', name: '주방/식당', x1: 5.25, z1: 3.82, x2: 10.45, z2: 8.35, wMm: 5200, dMm: 4500 },
      { id: 'alpha', name: '대형알파룸', x1: 2.42, z1: 0.14, x2: 6.10, z2: 3.55, wMm: 3700, dMm: 3450 },
      { id: 'bed2', name: '침실2', x1: 9.25, z1: 9.98, x2: 12.08, z2: 13.70, wMm: 2900, dMm: 3850 },
      { id: 'bed1', name: '침실1', x1: 12.34, z1: 9.98, x2: 15.26, z2: 13.70, wMm: 3000, dMm: 3850 },
      { id: 'dress', name: '드레스룸', x1: 0.14, z1: 1.64, x2: 1.76, z2: 6.75, wMm: 1700, dMm: 5150 },
      { id: 'entry', name: '현관', x1: 11.98, z1: 4.48, x2: 13.68, z2: 8.36, wMm: 1750, dMm: 3900 }
    ],
    labels: [
      { kind: 'room', group: 'room', focusId: 'living', text: '거실(5m광폭)', sub: '5,000×5,100', x: 6.52, y: 0.22, z: 11.40 },
      { kind: 'room', group: 'room', focusId: 'kitchen', text: '주방/식당', sub: '5,200×4,500', x: 7.75, y: 0.22, z: 6.45 },
      { kind: 'room', group: 'room', focusId: 'master', text: '안방(확장)', sub: '3,600×5,100', x: 1.95, y: 0.22, z: 9.65 },
      { kind: 'room', group: 'room', focusId: 'alpha', text: '대형알파룸', sub: '3,700×3,450', x: 4.26, y: 0.22, z: 1.85 },
      { kind: 'room', group: 'room', focusId: 'bed2', text: '침실2', sub: '2,900×3,850', x: 10.66, y: 0.22, z: 11.85 },
      { kind: 'room', group: 'room', focusId: 'bed1', text: '침실1', sub: '3,000×3,850', x: 13.80, y: 0.22, z: 11.85 },
      { kind: 'room', group: 'room', focusId: 'dress', text: '드레스룸', sub: '1,700×5,150', x: 0.94, y: 0.22, z: 4.20 },
      { kind: 'room', group: 'room', focusId: 'entry', text: '현관', sub: '1,750×3,900', x: 12.82, y: 0.22, z: 6.45 },
      { kind: 'room', group: 'detail', text: '다용도실', sub: '3,100×2,100', x: 11.40, y: 0.22, z: 3.30 },
      { kind: 'room', group: 'detail', text: '욕실1', sub: '1,650×2,450', x: 14.48, y: 0.22, z: 8.45 },
      { kind: 'room', group: 'detail', text: '욕실2', sub: '1,800×2,300', x: 2.90, y: 0.22, z: 5.62 },
      { kind: 'total', group: 'overall', text: '전체 폭 15,410 mm', x: 7.70, y: 0.06, z: 15.12 },
      { kind: 'dim', group: 'overall', text: '3,905', x: 1.95, y: 0.06, z: 14.38 },
      { kind: 'dim', group: 'overall', text: '5,220', x: 6.52, y: 0.06, z: 14.38 },
      { kind: 'dim', group: 'overall', text: '3,080', x: 10.66, y: 0.06, z: 14.38 },
      { kind: 'dim', group: 'overall', text: '3,205', x: 13.80, y: 0.06, z: 14.38 },
      { kind: 'total', group: 'overall', text: '전체 깊이 13,860 mm', x: -1.45, y: 0.06, z: 6.93 }
    ],
    roomBounds: {
      living: [3.80, 7.10, 9.25, 13.95], kitchen: [3.80, 3.55, 10.75, 8.65],
      master: [0.0, 6.75, 4.02, 12.35], alpha: [2.15, 0.0, 6.38, 3.80],
      bed2: [9.00, 9.70, 12.35, 13.95], bed1: [12.08, 9.70, 15.50, 13.95],
      dress: [0.0, 0.0, 4.02, 7.00], entry: [10.45, 2.05, 15.50, 9.95]
    },
    roomNames: {
      living: '거실 (5m 광폭)', kitchen: '주방 / 식당 · 팬트리 1·2', master: '안방 (확장)',
      alpha: '대형 알파룸 (확장)', bed2: '침실 2', bed1: '침실 1',
      dress: '드레스룸 · 욕실 2', entry: '현관 · 다용도실 · 욕실 1'
    },
    roomPresets: [
      { id: 'overview', name: '전체 조감', short: '전체', x: 7.705, y: 0.5, z: 7.2, r: 18.4, th: 0.28, ph: 0.90 },
      { id: 'living', name: '거실 (5m 광폭)', short: '거실', x: 6.52, y: 0.9, z: 11.4, r: 5.4, th: -0.42, ph: 1.24 },
      { id: 'kitchen', name: '주방·팬트리', short: '주방', x: 7.55, y: 0.9, z: 6.2, r: 5.2, th: 0.25, ph: 1.20 },
      { id: 'master', name: '안방 (확장)', short: '안방', x: 1.95, y: 0.85, z: 9.65, r: 5.0, th: 0.62, ph: 1.20 },
      { id: 'alpha', name: '대형 알파룸', short: '알파룸', x: 4.26, y: 0.85, z: 1.85, r: 4.4, th: 0.35, ph: 1.18 },
      { id: 'bed2', name: '침실2', short: '침실2', x: 10.66, y: 0.85, z: 11.85, r: 4.3, th: -0.30, ph: 1.18 },
      { id: 'bed1', name: '침실1', short: '침실1', x: 13.80, y: 0.85, z: 11.85, r: 4.3, th: -0.45, ph: 1.18 },
      { id: 'dress', name: '드레스룸·욕실2', short: '드레스룸', x: 1.8, y: 0.9, z: 4.8, r: 4.8, th: 0.35, ph: 1.12 },
      { id: 'entry', name: '현관·욕실1', short: '현관', x: 12.8, y: 0.9, z: 6.8, r: 4.8, th: -0.35, ph: 1.15 }
    ],
    photoZones: {
      overview:       { x: 7.705, y: 0.5, z: 7.2, r: 18.4, th: 0.28, ph: 0.90, fov: 44, ceil: false, label: '실사 조감' },
      living_art:     { x: 7.6, y: 1.18, z: 11.4, r: 3.4, th: -1.18, ph: 1.48, fov: 52, ceil: true, label: '거실 5m 아트월' },
      ldk_view:       { x: 7.0, y: 1.25, z: 7.2, r: 5.8, th: 0.05, ph: 1.50, fov: 52, ceil: true, label: '거실→주방 LDK' },
      master_hotel:   { x: 1.5, y: 1.12, z: 9.5, r: 2.8, th: 0.72, ph: 1.44, fov: 54, ceil: true, label: '안방 호텔뷰' },
      kitchen_island: { x: 7.6, y: 1.22, z: 5.2, r: 3.0, th: -0.55, ph: 1.44, fov: 52, ceil: true, label: '주방 아일랜드' },
      bed1_blue:      { x: 13.4, y: 1.15, z: 11.8, r: 2.5, th: 0.65, ph: 1.44, fov: 54, ceil: true, label: '침실1 뷰' }
    },
    roomDimSpecs: [
      { name: '거실 (5m 광폭)', size: '5,000 × 5,100', note: '남창 3,520×2,100 · 우물천장', preset: 'living' },
      { name: '주방 / 식당', size: '5,200 × 4,500', note: 'ㄷ자 주방 + 미니싱크 · 팬트리 1·2', preset: 'kitchen' },
      { name: '안방 (확장)', size: '3,600 × 5,100', note: '발코니 확장 통합 · 남창 2,220×2,100', preset: 'master' },
      { name: '대형 알파룸', size: '3,700 × 3,450', note: '북창 1,820×1,150 · 서재/대형드레스룸', preset: 'alpha' },
      { name: '침실 1 (확장)', size: '3,000 × 3,850', note: '남창 1,820×2,100 · 붙박이장', preset: 'bed1' },
      { name: '침실 2 (확장)', size: '2,900 × 3,850', note: '남창 1,820×2,100', preset: 'bed2' },
      { name: '드레스룸·파우더', size: '1,700 × 5,150', note: '초대형 5m 워크인 드레스룸', preset: 'dress' }
    ],
    defaultFurniture: [
      { type: 'rug_rect', name: '거실 대형 러그', x: 6.52, z: 11.45, rot: 90, scaleX: 1.25, scaleZ: 1.15, color: '#787d85' },
      { type: 'sofa_corner', name: '코너형 대형 소파', x: 5.15, z: 11.45, rot: 90, color: '#394860' },
      { type: 'coffee_table', name: '유리 커피테이블', x: 6.70, z: 11.45, rot: 90, color: '#272a30' },
      { type: 'tv_console', name: '플로팅 TV 거실장', x: 8.70, z: 11.45, rot: -90, scaleX: 1.15, color: '#33363d' },
      { type: 'tv_85', name: '삼성 Neo QLED 85인치 TV', x: 8.92, z: 11.45, rot: -90, color: '#111827' },
      { type: 'dining_set', name: '6인 마블 식탁세트', x: 7.45, z: 7.55, rot: 0, scaleX: 1.1, color: '#f3f2ee' },
      { type: 'bed_family', name: '안방 라지킹 침대', x: 1.35, z: 9.25, rot: 90, color: '#4d5159' },
      { type: 'nightstand', name: '안방 협탁', x: 0.48, z: 7.80, rot: 90, color: '#272a30' },
      { type: 'nightstand', name: '안방 협탁', x: 0.48, z: 10.70, rot: 90, color: '#272a30' },
      { type: 'ceragem_m6', name: '세라젬 파우제 M6 안마의자', x: 2.95, z: 11.35, rot: -150, color: '#cfc7bc' },
      { type: 'desk_l', name: '알파룸 ㄱ자 책상', x: 4.85, z: 1.25, rot: 0, color: '#e5e2dc' },
      { type: 'office_chair', name: '오피스 체어', x: 4.65, z: 1.75, rot: 180, color: '#272a30' },
      { type: 'bookshelf', name: '알파룸 책장', x: 2.75, z: 1.70, rot: 90, scaleX: 1.2, color: '#e2e5ea' },
      { type: 'bed_single', name: '침실2 슈퍼싱글', x: 9.95, z: 12.35, rot: 180, color: '#2c3e5e' },
      { type: 'desk', name: '침실2 책상', x: 11.65, z: 11.45, rot: -90, color: '#d6d8dc' },
      { type: 'bed_queen', name: '침실1 퀸 침대', x: 13.35, z: 12.35, rot: 180, color: '#284d85' },
      { type: 'wardrobe', name: '침실1 붙박이장', x: 14.35, z: 10.30, rot: 0, color: '#ece9e2' },
      { type: 'washtower', name: 'LG 트롬 오브제 워시타워 25kg', x: 11.30, z: 2.80, rot: 0, color: '#d8d5cf' }
    ]
  }
};
