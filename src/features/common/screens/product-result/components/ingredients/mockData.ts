export type IngredientType = 'danger' | 'warning' | 'safe';

export type Ingredient = {
  id: string;
  name: string;
  type: IngredientType;
  reason?: string | null;
};

export const mockIngredients: Ingredient[] = [
  {
    id: '1',
    name: '리모넨',
    type: 'danger',
    reason: '감귤류 알레르기가 있는 경우 자극을 줄 수 있어요.',
  },
  {
    id: '2',
    name: '시트랄',
    type: 'danger',
    reason: '피부 자극을 유발할 수 있는 향료 성분이에요.',
  },
  {
    id: '3',
    name: '리날룰',
    type: 'danger',
    reason: '향료 성분으로 알레르기 반응을 일으킬 수 있어요.',
  },
  {
    id: '4',
    name: '벤질 알코올',
    type: 'warning',
    reason: '방부제 역할을 하지만 피부 건조를 유발할 수 있어요.',
  },
  {
    id: '5',
    name: '헥실신남알',
    type: 'warning',
    reason: '알레르기성 접촉 피부염 보고 사례가 있어요.',
  },
  { id: '6', name: '향료', type: 'warning', reason: '향료의 혼합 성분.' },
  { id: '7', name: '글리세린', type: 'safe' },
  { id: '8', name: '정제수', type: 'safe' },
  { id: '9', name: '비타민 E', type: 'safe' },
  { id: '10', name: '판테놀', type: 'safe' },
];
