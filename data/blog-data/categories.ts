import type { CategoryInfo } from './types'

export const categories: CategoryInfo[] = [
  { slug: 'home-overview', label: '家づくり全体像', description: '家づくりの全体像と意思決定の順序を整理します' },
  { slug: 'my-home-choice', label: '私の住まい選び', description: '賃貸と持ち家、マンションと戸建てなど、私がどう決めたかを記録します' },
  { slug: 'housing-performance', label: '住宅性能', description: '断熱・気密・換気など住宅性能の基礎知識を解説します' },
  { slug: 'repair-maintenance', label: '修繕費と維持費', description: '長期的な修繕費と維持費の考え方を整理します' },
  { slug: 'financial-plan', label: '資金計画', description: '住宅ローンと資金計画の基礎を解説します' },
  { slug: 'wellnest-home', label: 'WELLNEST HOME', description: 'WELLNEST HOMEの特徴と高性能住宅としての評価をまとめます' },
  { slug: 'electricity-cost-record', label: '電気代と温湿度の記録', description: '月ごとの電気代、発電量、消費量、室内の温湿度を実測で記録します' },
]
