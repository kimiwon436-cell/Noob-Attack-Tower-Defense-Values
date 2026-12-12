// =====================================================================
//  뉴비 공격 타워 방어 — 가치표 데이터
//  단위: 💎 젬 (Core Crate 1개 = 100💎 기준)
//  평균 유저 보유 젬: 200~300💎
//  값을 바꾸려면 이 파일의 value 만 고치면 됩니다.
// =====================================================================

const META = {
  updated: "2026-12-12",
  avgGems: [200, 300],
  crateGemPrice: 100,
};

// 얻는 방법 키
//  summon : 코인 뽑기 (1회 100코인, 전설 100회 / 신화 1000회 천장)
//  crate  : Core Crate (100💎 / 10개 900💎 / 로벅스 59)
//  craft  : 제작
//  robux  : 로벅스 상품 / 번들 전용
const SOURCES = {
  summon: { label: "코인 뽑기", icon: "🎲" },
  crate:  { label: "Core Crate", icon: "📦" },
  craft:  { label: "제작", icon: "🔨" },
  robux:  { label: "로벅스 전용", icon: "💸" },
  drop:   { label: "맵 승리 드롭", icon: "🏆" },
};

const RARITY = {
  Common:    { color: "#aaaaaa", order: 1 },
  Uncommon:  { color: "#55ff55", order: 2 },
  Rare:      { color: "#55aaff", order: 3 },
  Epic:      { color: "#aa55ff", order: 4 },
  Legendary: { color: "#ffdc4f", order: 5 },
  Mythical:  { color: "#ff3b3b", order: 6 },
  Exclusive: { color: "#ff7ad9", order: 7 },
};

// demand: 1~5 (수요), trend: up / stable / down
// lv: 만렙 스탯 { dmg, cd, range, extra }
const UNITS = [
  // ---------------- 코인 뽑기 ----------------
  { name: "Noob", rarity: "Common", source: "summon", chance: "45% (등급)", value: 1, demand: 1, trend: "stable",
    lv: { max: 3, dmg: 15, cd: 0.5, range: 10 }, role: "밸런스" },
  { name: "Soldier Noob", rarity: "Uncommon", source: "summon", chance: "35% (등급)", value: 3, demand: 1, trend: "stable",
    lv: { max: 3, dmg: 25, cd: 0.4, range: 20 }, role: "밸런스" },
  { name: "Zombie Noob", rarity: "Uncommon", source: "summon", chance: "35% (등급)", value: 3, demand: 1, trend: "stable",
    lv: { max: 3, dmg: 30, cd: 0.5, range: 20 }, role: "속사" },
  { name: "Spear Noob", rarity: "Rare", source: "summon", chance: "15% (등급)", value: 6, demand: 2, trend: "stable",
    lv: { max: 3, dmg: 45, cd: 0.6, range: 30 }, role: "저격" },
  { name: "Boxer Noob", rarity: "Rare", source: "summon", chance: "15% (등급)", value: 6, demand: 2, trend: "stable",
    lv: { max: 4, dmg: 40, cd: 0.4, range: 30 }, role: "속사" },
  { name: "SledgeHammer Noob", rarity: "Rare", source: "summon", chance: "15% (등급)", value: 5, demand: 1, trend: "down",
    lv: { max: 4, dmg: 50, cd: 0.8, range: 25 }, role: "중장타" },
  { name: "Shielder Noob", rarity: "Epic", source: "summon", chance: "4% (등급)", value: 14, demand: 2, trend: "stable",
    lv: { max: 4, dmg: 75, cd: 0.6, range: 30 }, role: "중장타" },
  { name: "Knight Noob", rarity: "Epic", source: "summon", chance: "4% (등급)", value: 16, demand: 2, trend: "stable",
    lv: { max: 3, dmg: 85, cd: 0.5, range: 30 }, role: "중장타" },
  { name: "Medic Noob", rarity: "Epic", source: "summon", chance: "4% (등급)", value: 20, demand: 3, trend: "up",
    lv: { max: 4, dmg: 0, cd: 0, range: 0, extra: "웨이브당 +300💰" }, role: "농사" },
  { name: "Ninja Noob", rarity: "Epic", source: "summon", chance: "4% (등급)", value: 22, demand: 3, trend: "stable",
    lv: { max: 4, dmg: 90, cd: 0.35, range: 25 }, role: "속사" },
  { name: "Barbarian Noob", rarity: "Legendary", source: "summon", chance: "0.9% (등급) · 100회 천장", value: 60, demand: 3, trend: "stable",
    lv: { max: 4, dmg: 135, cd: 0.4, range: 35 }, role: "중장타" },
  { name: "Builder Noob", rarity: "Legendary", source: "summon", chance: "0.9% (등급) · 100회 천장", value: 65, demand: 3, trend: "stable",
    lv: { max: 4, dmg: 3000, cd: 15, range: 16, extra: "벽 설치 (벽 체력 3000)" }, role: "서포트" },
  { name: "Nature Noob", rarity: "Legendary", source: "summon", chance: "0.9% (등급) · 100회 천장", value: 75, demand: 4, trend: "up",
    lv: { max: 4, dmg: 180, cd: 0.5, range: 40, extra: "슬로우 15%" }, role: "밸런스 · 슬로우" },
  { name: "Gunner Noob", rarity: "Legendary", source: "summon", chance: "0.9% (등급) · 100회 천장", value: 85, demand: 4, trend: "up",
    lv: { max: 4, dmg: 200, cd: 0.3, range: 40 }, role: "속사" },
  { name: "Laser Noob", rarity: "Mythical", source: "summon", chance: "0.1% (등급) · 1000회 천장", value: 450, demand: 4, trend: "stable",
    lv: { max: 5, dmg: 175, cd: 0.2, range: 45, extra: "슬로우 25%" }, role: "저격 · 슬로우" },
  { name: "Magical Noob", rarity: "Mythical", source: "summon", chance: "0.1% (등급) · 1000회 천장", value: 520, demand: 5, trend: "up",
    lv: { max: 6, dmg: 450, cd: 0.2, range: 40, extra: "150° 광역 (3렙부터)" }, role: "광역" },
  { name: "Hologram Noob", rarity: "Mythical", source: "summon", chance: "0.1% (등급) · 1000회 천장", value: 550, demand: 4, trend: "stable",
    lv: { max: 4, dmg: 500, cd: 0.5, range: 30, extra: "클론 소환" }, role: "저격 · 클론" },
  { name: "King Noob", rarity: "Mythical", source: "summon", chance: "0.1% (등급) · 1000회 천장", value: 600, demand: 5, trend: "up",
    lv: { max: 4, dmg: 0, cd: 15, range: 0, extra: "15초마다 +500💰" }, role: "농사" },

  // ---------------- Core Crate ----------------
  { name: "Shoulder Gun Noob", rarity: "Epic", source: "crate", chance: "92%", value: 50, demand: 2, trend: "down",
    lv: { max: 4, dmg: 120, cd: 0.5, range: 30 }, role: "속사" },
  { name: "Laser Visor Noob", rarity: "Legendary", source: "crate", chance: "5%", value: 700, demand: 4, trend: "stable",
    lv: { max: 4, dmg: 300, cd: 0.5, range: 30, extra: "슬로우 15%" }, role: "레이저 · 슬로우" },
  { name: "Sharp hand Noob", rarity: "Legendary", source: "crate", chance: "2.9%", value: 1100, demand: 5, trend: "up",
    lv: { max: 4, dmg: 500, cd: 0.5, range: 30, extra: "130° 부채꼴 125 피해" }, role: "근접 · 부채꼴" },
  { name: "Core Blaster Noob", rarity: "Mythical", source: "crate", chance: "0.1%", value: 15000, demand: 5, trend: "up",
    lv: { max: 6, dmg: 400, cd: 0.25, range: 25, extra: "레이저 사거리 40" }, role: "근접 + 레이저" },

  // ---------------- 제작 ----------------
  { name: "Core Knuckle Noob", rarity: "Mythical", source: "craft", chance: "Core Blaster + Helmet + Core", value: 17500, demand: 5, trend: "up",
    lv: { max: 6, dmg: 700, cd: 0.2, range: 35 }, role: "근접 최강" },

  // ---------------- 로벅스 ----------------
  { name: "Fairy Noob", rarity: "Exclusive", source: "robux", chance: "로벅스 상품 / 번들", value: 1500, demand: 4, trend: "stable",
    lv: { max: 6, dmg: 150, cd: 0.3, range: 35, extra: "30초마다 +150💰" }, role: "저격 · 농사" },
  { name: "Mafia Noob", rarity: "Exclusive", source: "robux", chance: "로벅스 상품 / 번들", value: 2000, demand: 4, trend: "stable",
    lv: { max: 5, dmg: 450, cd: 0.5, range: 35 }, role: "속사" },
];

const ITEMS = [
  { name: "Helmet", rarity: "Legendary", source: "drop", value: 40, demand: 4, trend: "up",
    desc: "승리 시 드롭: Noob Island 5% · Dark Forest 3% · Deadland 1%", use: "Core Knuckle Noob 제작 재료", sell: 100 },
  { name: "Core", rarity: "Mythical", source: "drop", value: 250, demand: 5, trend: "up",
    desc: "승리 시 드롭: Noob Island 1% · Dark Forest 0.5%", use: "Core Knuckle Noob 제작 재료", sell: 1000 },
  { name: "Core Crate", rarity: "Epic", source: "crate", value: 100, demand: 3, trend: "stable",
    desc: "상점 100💎 (10개 900💎) · 로벅스 59", use: "Shoulder Gun 92% · Laser Visor 5% · Sharp hand 2.9% · Core Blaster 0.1%", sell: 0 },
];

// 사인 유닛 가치 = 유닛 가치 × 배율 + 최소 가산
//   (사인은 유닛 1개당 1번만, 나중에 다시 생기지 않는 한정품이라 가산이 붙음)
const SIGNS = [
  { role: "Owner",     mult: 5.0, bonus: 1500, color: "#ff4d4d", note: "가장 희귀. 게임 주인 1명만 사인 가능" },
  { role: "Co-Owner",  mult: 3.5, bonus: 1000, color: "#ff9a3c", note: "공동 주인 사인" },
  { role: "Developer", mult: 2.5, bonus: 600,  color: "#4dc3ff", note: "개발자 사인" },
  { role: "Partner",   mult: 1.8, bonus: 300,  color: "#7dff7a", note: "파트너 사인" },
];
