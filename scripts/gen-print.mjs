// 하프덱 구성 시트(A4 세로) 생성 → public/print/half-deck-sheet.html
// 장수는 src/data/deck.json 의 half 그룹(def/max)을 따른다. 실행: node scripts/gen-print.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const deck = JSON.parse(readFileSync(new URL('../src/data/deck.json', import.meta.url), 'utf8')).half;
const G = Object.fromEntries(deck.groups.map((g) => [g.id, g]));

const W = 210, H = 297;
const CW = 63, CH = 88;      // 카드 크기 (슬리브 없음)
const STEP = 13;             // 겹침 간격 = 보이는 위쪽 띠 높이
const GUT = 4.2;             // 번호 여백 (각 열 왼쪽)
const M = (W - 3 * (CW + GUT)) / 2; // 좌우 여백
const Y0 = 34;               // 슬롯 시작 y
const colX = (i) => M + GUT + i * (CW + GUT);

const cols = [
  { g: G.pokemon, no: '①', name: '포켓몬', tint: '#e7efff', line: '#1d4ed8' },
  { g: G.trainer, no: '②', name: '트레이너스', tint: '#fff3dc', line: '#b45309' },
  { g: G.energy, no: '③', name: '에너지', tint: '#e6f6ea', line: '#15803d' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const t = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" ${o.bold ? 'font-weight="700"' : ''} ${o.anchor ? `text-anchor="${o.anchor}"` : ''} ${o.fill ? `fill="${o.fill}"` : ''}>${esc(s)}</text>`;

let s = '';
// 헤더
s += t(M, 11, '하프덱 구성 시트 (30장)', 7, { bold: true });
s += t(W - M, 11, '덱 이름 ____________  주력 타입 ______', 3.4, { anchor: 'end' });
s += t(M, 17, '카드를 칸 위쪽에 맞춰 아래로 겹쳐 올리세요. 번호는 왼쪽 여백에 보입니다.   ● 검정 번호 = 기본 구성   회색 번호 = 여유(넣어도 됨)', 2.8, { fill: '#333' });

cols.forEach((c, i) => {
  const x = colX(i), { def, max, min } = c.g;
  const boxH = (max - 1) * STEP + CH;
  // 열 제목
  s += `<rect x="${x}" y="21" width="${CW}" height="10" rx="1.5" fill="${c.tint}" stroke="${c.line}" stroke-width="0.5"/>`;
  s += t(x + 2.5, 27.6, `${c.no} ${c.name}`, 4.4, { bold: true, fill: c.line });
  s += t(x + CW - 2.5, 27.6, `기본 ${def}장 (${min}~${max})`, 3.2, { anchor: 'end', fill: '#222' });
  // 슬롯 영역
  s += `<rect x="${x}" y="${Y0}" width="${CW}" height="${boxH}" fill="${c.tint}" stroke="#333" stroke-width="0.5"/>`;
  // 여유 구간(빗금)
  if (max > def) {
    s += `<rect x="${x}" y="${Y0 + def * STEP}" width="${CW}" height="${(max - def) * STEP}" fill="url(#hatch)"/>`;
  }
  for (let n = 1; n <= max; n++) {
    const top = Y0 + (n - 1) * STEP;
    if (n > 1) s += `<line x1="${x}" y1="${top}" x2="${x + CW}" y2="${top}" stroke="${n > def ? '#999' : '#666'}" stroke-width="0.25" ${n > def ? 'stroke-dasharray="1.2 1"' : ''}/>`;
    const cx = x - GUT / 2, cy = top + STEP / 2;
    if (n <= def) {
      s += `<circle cx="${cx}" cy="${cy}" r="1.9" fill="#111"/>`;
      s += t(cx, cy + 0.85, String(n), 2.4, { bold: true, anchor: 'middle', fill: '#fff' });
    } else {
      s += t(cx, cy + 0.85, String(n), 2.4, { anchor: 'middle', fill: '#777' });
    }
  }
  // 마지막 칸: 카드 전체 크기 표시
  s += `<rect x="${x}" y="${Y0 + (max - 1) * STEP}" width="${CW}" height="${CH}" fill="none" stroke="#555" stroke-width="0.3" stroke-dasharray="2 1.2"/>`;
});

// 포켓몬/트레이너스/에너지 열 아래 여백 활용
const eBottom = Y0 + (G.energy.max - 1) * STEP + CH;     // 에너지 열 끝
const tBottom = Y0 + (G.trainer.max - 1) * STEP + CH;    // 트레이너스 열 끝
const x3 = colX(2), x2 = colX(1);

// 트레이너스 열 아래: 구성 팁
if (H - 6 - tBottom > 18) {
  const y = tBottom + 4;
  s += `<rect x="${x2}" y="${y}" width="${CW}" height="${H - 6 - y}" rx="1.5" fill="none" stroke="#999" stroke-width="0.3"/>`;
  s += t(x2 + 2, y + 5, '구성 팁 (비공식 권장)', 3.1, { bold: true });
  s += t(x2 + 2, y + 9.6, '서포트 3~5 · 아이템 7~9 · 도구/스타디움 0~2', 2.6);
  s += t(x2 + 2, y + 13.6, '서포트는 한 턴에 1장만 사용 가능', 2.6);
}

// 에너지 열 아래: 합계 + 규칙 + 눈금자
{
  let y = eBottom + 4;
  const bottom = H - 6;
  s += `<rect x="${x3}" y="${y}" width="${CW}" height="${bottom - y}" rx="1.5" fill="none" stroke="#555" stroke-width="0.35"/>`;
  s += t(x3 + 2.5, y + 6, '합계 확인', 3.6, { bold: true });
  s += t(x3 + 2.5, y + 12.5, '포켓몬 ___ + 트레이너스 ___ + 에너지 ___', 2.9);
  s += t(x3 + 2.5, y + 18, '= 30장', 3.4, { bold: true });
  const rules = ['덱은 정확히 30장, 사이드 3장', '시작 패 7장 · 벤치 최대 5마리', '같은 이름 2장까지 (기본 에너지 제외)※', '기본 포켓몬 5장 이상 권장', 'ACE SPEC 카드는 덱 전체 1장'];
  rules.forEach((r, k) => { s += t(x3 + 2.5, y + 26 + k * 5, '• ' + r, 2.8); });
  s += t(x3 + 2.5, y + 26 + rules.length * 5 + 1, '※ 하프덱 전용 규정은 룰북에 없어 비공식', 2.3, { fill: '#555' });
  // 5cm 눈금자
  const ry = bottom - 8, rx = x3 + 6.5;
  s += `<line x1="${rx}" y1="${ry}" x2="${rx + 50}" y2="${ry}" stroke="#000" stroke-width="0.4"/>`;
  for (let k = 0; k <= 5; k++) s += `<line x1="${rx + k * 10}" y1="${ry - 1.8}" x2="${rx + k * 10}" y2="${ry + 1.8}" stroke="#000" stroke-width="0.35"/>`;
  s += t(x3 + CW / 2, ry + 5.2, '이 선이 정확히 5cm인지 확인 (100% 인쇄)', 2.4, { anchor: 'middle' });
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}" font-family="'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif">
<defs><pattern id="hatch" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.4" stroke="#bbb" stroke-width="0.35"/></pattern></defs>
<rect width="${W}" height="${H}" fill="#fff"/>
${s}
</svg>`;

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><title>TurnMate 하프덱 구성 시트 (A4)</title>
<style>@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0;background:#fff}svg{display:block}</style></head>
<body>${svg}</body></html>`;

writeFileSync(new URL('../public/print/half-deck-sheet.html', import.meta.url), html);
console.log('wrote public/print/half-deck-sheet.html');
