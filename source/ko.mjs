// Viewer-only labels. Keep upstream catalog metadata and module exports intact.
const labels = {
  'silk-reaver': ['비단 참격', '검격'],
  'choir-rail': ['합창 광선포', '아크 포격'],
  'paper-tempest': ['종이 폭풍', '연발 사격'],
  'fault-engine': ['단층 기관', '중력'],
  'thorn-rush': ['가시 쇄도', '속박'],
  'star-manta': ['별빛 가오리', '파도'],
  crownfall: ['추락하는 왕관', '빗속 뜰'],
  'razor-noon': ['정오의 칼날', '하얀 분지'],
  slipstitch: ['숨은 바느질', '자개 전당'],
  'split-second': ['찰나의 참격', '교차로'],
  afterbell: ['여운의 종', '저녁 호수']
}

export const attackLabel = (id) => labels[id]
