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
  { name: "King Noob", rarity: "Mythical", source: "summon", chance: "0.1% (등급) · 1000회 천장", value: 250, demand: 3, trend: "down",
    lv: { max: 4, dmg: 0, cd: 15, range: 0, extra: "15초마다 +500💰" }, role: "농사 (초반용)" },

  // ---------------- Core Crate ----------------
  { name: "Shoulder Gun Noob", rarity: "Epic", source: "crate", chance: "92%", value: 50, demand: 2, trend: "down",
    lv: { max: 4, dmg: 120, cd: 0.5, range: 30 }, role: "속사" },
  { name: "Laser Visor Noob", rarity: "Legendary", source: "crate", chance: "5%", value: 700, demand: 4, trend: "stable",
    lv: { max: 4, dmg: 300, cd: 0.5, range: 30, extra: "슬로우 15%" }, role: "레이저 · 슬로우" },
  { name: "Sharp hand Noob", rarity: "Legendary", source: "crate", chance: "2.9%", value: 1100, demand: 5, trend: "up",
    lv: { max: 4, dmg: 500, cd: 0.5, range: 30, extra: "130° 부채꼴 125 피해" }, role: "근접 · 부채꼴" },
  { name: "Core Blaster Noob", rarity: "Mythical", source: "crate", chance: "0.1%", value: 6000, demand: 5, trend: "up",
    lv: { max: 6, dmg: 400, cd: 0.25, range: 25, extra: "레이저 사거리 40" }, role: "근접 + 레이저" },

  // ---------------- 제작 ----------------
  { name: "Core Knuckle Noob", rarity: "Mythical", source: "craft", chance: "Core Blaster + Helmet + Core", value: 7500, demand: 5, trend: "up",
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
];

// 사인 유닛 가치 = 유닛 가치 × 배율 + 최소 가산
//   (사인은 유닛 1개당 1번만, 나중에 다시 생기지 않는 한정품이라 가산이 붙음)
const SIGNS = [
  { role: "Owner",     mult: 5.0, bonus: 1500, color: "#ff4d4d", note: "가장 희귀. 게임 주인 1명만 사인 가능" },
  { role: "Co-Owner",  mult: 3.5, bonus: 1000, color: "#ff9a3c", note: "공동 주인 사인" },
  { role: "Developer", mult: 2.5, bonus: 600,  color: "#4dc3ff", note: "개발자 사인" },
  { role: "Partner",   mult: 1.8, bonus: 300,  color: "#7dff7a", note: "파트너 사인" },
];

// 레벨별 스탯 [데미지, 공격간격(초), 사거리, 업글 비용, 특수]
const LEVELS = {
  "Noob": [[5,1,5,100],[10,0.75,7,100],[15,0.5,10,150]],
  "Soldier Noob": [[10,1,15,150],[20,0.6,20,200],[25,0.4,20,300]],
  "Zombie Noob": [[15,1,10,200],[20,0.5,15,150],[30,0.5,20,250]],
  "Spear Noob": [[30,1,15,300],[40,0.8,25,300],[45,0.6,30,450]],
  "Boxer Noob": [[20,1,15,250],[25,0.8,20,250],[35,0.6,25,400],[40,0.4,30,550]],
  "SledgeHammer Noob": [[20,1.5,10,400],[25,1,15,300],[30,1,20,500],[50,0.8,25,700]],
  "Shielder Noob": [[30,1,10,400],[50,0.85,20,350],[60,0.75,25,600],[75,0.6,30,800]],
  "Knight Noob": [[35,1,20,450],[60,0.6,25,600],[85,0.5,30,1200]],
  "Medic Noob": [[0,0,0,200,"+50💰"],[0,0,0,200,"+100💰"],[0,0,0,450,"+250💰"],[0,0,0,600,"+300💰"]],
  "Ninja Noob": [[45,1,15,500],[65,0.8,15,450],[75,0.6,20,800],[90,0.35,25,1100]],
  "Barbarian Noob": [[90,1,10,600],[100,0.9,15,700],[120,0.6,30,1200],[135,0.4,35,2000]],
  "Builder Noob": [[500,25,12,600,"벽"],[1000,20,13,700,"벽"],[1500,20,14,1200,"벽"],[3000,15,16,1500,"벽"]],
  "Nature Noob": [[100,1,15,750],[150,0.8,25,800],[175,0.65,35,1500,"슬로우 10%"],[180,0.5,40,2000,"슬로우 15%"]],
  "Gunner Noob": [[120,1,25,800],[150,0.6,30,650],[180,0.45,35,1000],[200,0.3,40,1750]],
  "Laser Noob": [[100,1,25,1000],[120,0.7,30,1250],[140,0.5,35,2000,"슬로우 15%"],[145,0.3,40,4000,"슬로우 20%"],[175,0.2,45,6500,"슬로우 25%"]],
  "Magical Noob": [[150,1,15,1000],[175,0.9,20,1500],[250,0.75,25,2250,"광역 75°"],[325,0.5,30,2500,"광역 90°"],[400,0.4,35,3000,"광역 120°"],[450,0.2,40,3500,"광역 150°"]],
  "Hologram Noob": [[150,1,10,1500],[250,0.8,20,1200],[350,0.6,25,2500],[500,0.5,30,4500]],
  "King Noob": [[0,30,0,1000,"+100💰"],[0,25,0,2000,"+200💰"],[0,20,0,3000,"+400💰"],[0,15,0,6000,"+500💰"]],
  "Shoulder Gun Noob": [[50,1,10,400],[65,0.85,20,550],[80,0.75,25,750],[120,0.5,30,900]],
  "Laser Visor Noob": [[100,1,15,600],[250,0.8,20,1000],[275,0.6,25,1500,"슬로우 15%"],[300,0.5,30,1850,"슬로우 15%"]],
  "Sharp hand Noob": [[150,1,10,800],[300,0.8,15,1350],[400,0.6,25,1850,"부채꼴 90° 85"],[500,0.5,30,2250,"부채꼴 130° 125"]],
  "Core Blaster Noob": [[150,1,10,1000,"레이저 20"],[250,0.8,12,1350,"레이저 25"],[275,0.6,15,1800,"레이저 30"],[300,0.5,20,2250,"레이저 35"],[350,0.4,25,2500,"레이저 40"],[400,0.25,25,3000,"레이저 40"]],
  "Core Knuckle Noob": [[200,1,12,1500],[380,0.8,15,1500],[450,0.6,20,2000],[500,0.5,25,3000],[600,0.4,30,4000],[700,0.2,35,5500]],
  "Fairy Noob": [[30,1,10,800],[60,0.9,15,800],[90,0.8,20,1500],[100,0.6,25,2000,"40초 +50💰"],[130,0.5,30,3000,"35초 +100💰"],[150,0.3,35,4000,"30초 +150💰"]],
  "Mafia Noob": [[100,1,15,1000],[150,0.9,20,1000],[175,0.85,25,2000],[250,0.6,30,3000],[450,0.5,35,4000]],
};

// 상자
const CRATES = [
  { name: "Core Crate", rarity: "Epic", value: 100, demand: 3, trend: "stable",
    price: "100💎 · 10개 900💎 · 로벅스 59 (x3 177 · x10 590)",
    drops: [
      { unit: "Shoulder Gun Noob", chance: 92 },
      { unit: "Laser Visor Noob", chance: 5 },
      { unit: "Sharp hand Noob", chance: 2.9 },
      { unit: "Core Blaster Noob", chance: 0.1 },
    ] },
];
