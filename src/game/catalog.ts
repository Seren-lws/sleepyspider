// 装扮、称号、晚安小签清单：哪些一开始就有，哪些要升到几级才送
export type ItemKind = 'back' | 'bg' | 'face' | 'levelup' | 'win'

export interface Item {
  id: string
  kind: ItemKind
  name: string
  level: number
}

export type NoteIcon = 'cat' | 'fox' | 'wolf' | 'cloud' | 'moon' | 'star'

export interface GoodnightNote {
  id: string
  icon: NoteIcon
  title: string
  text: string
}

export interface LevelTitle {
  level: number
  name: string
}

/** 最初版本就有的装扮 id（给老存档做精准补发时区分新旧用） */
export const LEGACY_ITEM_IDS = new Set([
  'pink', 'cat', 'cream', 'lu-gift', 'win-stars',
  'strawberry', 'lavender', 'pearl', 'starry', 'sakura', 'moon', 'cloud',
  'lu-sheep', 'win-catnap', 'lu-moon', 'lu-balloon', 'win-sakura', 'lu-kitten', 'lu-bubble',
])

export const ITEMS: Item[] = [
  // 初始自带
  { id: 'pink', kind: 'back', name: '粉色格纹', level: 1 },
  { id: 'cat', kind: 'back', name: '小白猫', level: 1 },
  { id: 'cream', kind: 'bg', name: '奶油圆点', level: 1 },
  { id: 'classic', kind: 'face', name: '奶油经典', level: 1 },
  { id: 'lu-gift', kind: 'levelup', name: '礼物盒', level: 1 },
  { id: 'win-stars', kind: 'win', name: '星星飘走', level: 1 },

  // Lv.2 - Lv.17（补齐原先 Lv.12、Lv.16 的空档）
  { id: 'strawberry', kind: 'back', name: '草莓牛奶', level: 2 },
  { id: 'lavender', kind: 'bg', name: '薰衣草', level: 3 },
  { id: 'pearl', kind: 'back', name: '珍珠蕾丝', level: 4 },
  { id: 'starry', kind: 'bg', name: '星空', level: 5 },
  { id: 'sakura', kind: 'bg', name: '樱花', level: 6 },
  { id: 'moon', kind: 'back', name: '月亮', level: 7 },
  { id: 'cloud', kind: 'bg', name: '云朵', level: 8 },
  { id: 'lu-sheep', kind: 'levelup', name: '小羊送礼', level: 9 },
  { id: 'win-catnap', kind: 'win', name: '小猫睡觉', level: 10 },
  { id: 'lu-moon', kind: 'levelup', name: '月亮垂丝带', level: 11 },
  { id: 'moonpaper', kind: 'face', name: '月光信纸', level: 12 },
  { id: 'lu-balloon', kind: 'levelup', name: '气球飘来', level: 13 },
  { id: 'win-sakura', kind: 'win', name: '樱花落', level: 14 },
  { id: 'lu-kitten', kind: 'levelup', name: '小猫推礼物', level: 15 },
  { id: 'fox', kind: 'back', name: '小狐狸', level: 16 },
  { id: 'lu-bubble', kind: 'levelup', name: '大泡泡', level: 17 },

  // Lv.18 - Lv.42（猫猫、狐狸、狼、云朵、月亮、星星高阶装扮池）
  { id: 'pinkcloud', kind: 'bg', name: '晚云粉霞', level: 18 },
  { id: 'stardust', kind: 'back', name: '星尘格纹', level: 19 },
  { id: 'parchment', kind: 'face', name: '手帐羊皮', level: 20 },
  { id: 'silvermoon', kind: 'bg', name: '银月松林', level: 21 },
  { id: 'wolf', kind: 'back', name: '银月小狼', level: 22 },
  { id: 'galaxy', kind: 'bg', name: '星河梦境', level: 24 },
  { id: 'berrytea', kind: 'face', name: '莓果茶会', level: 25 },
  { id: 'cloudcat', kind: 'back', name: '云端小猫', level: 26 },
  { id: 'foxcloud', kind: 'bg', name: '狐狸尾巴云', level: 28 },
  { id: 'starink', kind: 'face', name: '星夜墨蓝', level: 30 },
  { id: 'twinmoon', kind: 'back', name: '双月星轨', level: 32 },
  { id: 'moonstars', kind: 'bg', name: '月夜群星', level: 34 },
  { id: 'snowwolf', kind: 'back', name: '雪夜银狼', level: 36 },
  { id: 'sagecloud', kind: 'face', name: '云雾鼠尾草', level: 38 },
  { id: 'cloudsea', kind: 'bg', name: '云海月升', level: 40 },
  { id: 'starcat', kind: 'back', name: '星月绒猫', level: 42 },
]

export const KIND_NAME: Record<ItemKind, string> = {
  back: '牌背',
  bg: '背景',
  face: '牌面',
  levelup: '升级动画',
  win: '胜利动画',
}

export const TITLES: LevelTitle[] = [
  { level: 1, name: '瞌睡学徒' },
  { level: 5, name: '数羊小能手' },
  { level: 10, name: '星光拾荒者' },
  { level: 15, name: '云朵收集家' },
  { level: 20, name: '月下理牌师' },
  { level: 25, name: '狐火旅人' },
  { level: 30, name: '银月守夜人' },
  { level: 35, name: '星河织梦者' },
  { level: 40, name: '云海漫步者' },
  { level: 45, name: '群星加冕者' },
  { level: 50, name: '永夜睡梦王' },
]

/** 24 张晚安小签：所有没有固定装扮的升级都会解锁一张，永不断档 */
export const GOODNIGHT_NOTES: GoodnightNote[] = [
  { id: 'n01', icon: 'cat', title: '窗台上的呼噜声', text: '小白猫把爪子揣进肚子底下，替你把今晚的风声都按了静音。' },
  { id: 'n02', icon: 'fox', title: '橘色小狐狸的围巾', text: '小狐狸把蓬松的尾巴绕成一圈，说今晚不用急着想明天的事。' },
  { id: 'n03', icon: 'wolf', title: '银狼的守夜班', text: '高处有一只安静的银狼替你看着月亮，你可以放心把灯拧暗。' },
  { id: 'n04', icon: 'cloud', title: '蓬松棉花云', text: '挑一朵最厚实的云当枕头，把一天的碎念头都陷进去。' },
  { id: 'n05', icon: 'moon', title: '弯月寄来的信', text: '月亮今天稍微偏了一点，刚好把温柔的光斜斜照在牌桌上。' },
  { id: 'n06', icon: 'star', title: '口袋里的碎星', text: '每一串收齐的牌，都像往睡衣口袋里偷偷塞进了一颗小星星。' },
  { id: 'n07', icon: 'cat', title: '踩奶时间', text: '绒毛小猫在被角轻轻踩了两下，宣布今夜的烦恼全部作废。' },
  { id: 'n08', icon: 'fox', title: '林间小狐火', text: '远处亮起两三点暖橘色的小灯，是小狐狸提着灯笼巡山回来啦。' },
  { id: 'n09', icon: 'wolf', title: '雪松与低吟', text: '银狼对着月亮轻轻叹了口气，呼出的白雾变成了一片柔和的星云。' },
  { id: 'n10', icon: 'cloud', title: '晚霞的余温', text: '白天的最后一缕粉色云霞还没散，刚好留给你当睡前夜灯。' },
  { id: 'n11', icon: 'moon', title: '月光烘干机', text: '把疲惫摊在月光底下晾一会儿，明早醒来就会变得轻飘飘的。' },
  { id: 'n12', icon: 'star', title: '慢半拍的流星', text: '有一颗特别困的流星慢慢滑过去，连许愿都不用赶时间。' },
  { id: 'n13', icon: 'cat', title: '屋顶赏月猫', text: '两只耳朵在夜色里竖得尖尖的，其实是在偷听你翻牌的声音。' },
  { id: 'n14', icon: 'fox', title: '狐狸尾巴云', text: '天边拖出一道长长的橘粉色云尾，像谁在夜空里轻轻甩了甩尾巴。' },
  { id: 'n15', icon: 'wolf', title: '静谧的伴行者', text: '不吵也不闹，只安静趴在牌桌边陪你把这一局双色理顺。' },
  { id: 'n16', icon: 'cloud', title: '云海小渡船', text: '等这一局收完，就坐上云朵小船慢慢漂进梦里吧。' },
  { id: 'n17', icon: 'moon', title: '双月同辉夜', text: '天上一轮弯月，牌背上一轮弯月，今晚的好运成双成对。' },
  { id: 'n18', icon: 'star', title: '北极星的坐标', text: '牌局绕得再远也没关系，抬头总有一颗亮星星替你指路。' },
  { id: 'n19', icon: 'cat', title: '打哈欠的信号', text: '小猫张大嘴巴打了个圆圆的哈欠——这可是很认真的晚安提醒哦。' },
  { id: 'n20', icon: 'fox', title: '冬夜暖炉边', text: '小狐狸把耳朵贴在暖呼呼的茶杯旁，听着热气咕噜咕噜冒出来。' },
  { id: 'n21', icon: 'wolf', title: '雪原上的脚印', text: '月光照亮一串深浅不一的梅花脚印，每一步都走得从容笃定。' },
  { id: 'n22', icon: 'cloud', title: '雨后轻云', text: '洗干净的夜空像刚铺好的新纸，干爽、柔软、什么都可以重新开始。' },
  { id: 'n23', icon: 'moon', title: '银色丝带', text: '月亮垂下一根细细的丝带，把你攒下的每一颗金平糖都串了起来。' },
  { id: 'n24', icon: 'star', title: '永不打烊的星夜', text: '无论升到第几级，这片有猫、狐狸、银狼和群星的夜空永远为你亮着。' },
]

export const itemAtLevel = (level: number) => ITEMS.find((i) => i.level === level) ?? null
export const isUnlocked = (id: string, level: number) => (ITEMS.find((i) => i.id === id)?.level ?? 99) <= level

export function titleForLevel(level: number): string {
  let cur = TITLES[0].name
  for (const t of TITLES) {
    if (level >= t.level) cur = t.name
  }
  if (level >= 60) {
    const stars = Math.min(5, Math.floor((level - 50) / 10))
    return `${cur} ${'✦'.repeat(stars)}`
  }
  return cur
}

export function nextTitleAfter(level: number): LevelTitle | null {
  return TITLES.find((t) => t.level > level) ?? null
}

/** 算出从 Lv.2 到目标等级之间，一共经过了多少个“无固定装扮的空档级” */
export function noteSlotCount(level: number): number {
  let count = 0
  for (let L = 2; L <= level; L++) {
    if (!itemAtLevel(L)) count++
  }
  return count
}

/** 如果这一级没有固定装扮，就送对应的晚安小签（全部收齐后循环展示星光重温） */
export function noteAtLevel(level: number): GoodnightNote | null {
  if (level < 2 || itemAtLevel(level)) return null
  const idx = noteSlotCount(level) - 1
  return GOODNIGHT_NOTES[idx % GOODNIGHT_NOTES.length]
}

/** 当前等级已解锁的所有晚安小签（不重复） */
export function unlockedNotes(level: number): GoodnightNote[] {
  const n = Math.min(GOODNIGHT_NOTES.length, noteSlotCount(level))
  return GOODNIGHT_NOTES.slice(0, n)
}

/** 升级时从已经解锁的升级动画里随机挑一个 */
export function pickLevelupStyle(level: number) {
  const pool = ITEMS.filter((i) => i.kind === 'levelup' && i.level <= level)
  return pool[Math.floor(Math.random() * pool.length)]?.id ?? 'lu-gift'
}
