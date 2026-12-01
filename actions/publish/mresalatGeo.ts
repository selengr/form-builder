'use server';

import { api } from '@/services/axios/actionWapper';

const stateFilter = {
  type: 'COMBO',
  entity: 'STATE',
  mode: 'STATE__ALL',
  input: '',
  page: 0,
  rows: 1000,
};

export async function getMresalatStatesAction() {
  const url =
    `/geo/state-custom-combo?customComboFilterModel=` +
    encodeURIComponent(JSON.stringify(stateFilter));

  return api.get(url);
}

export async function getMresalatCitiesAction(stateId: string) {
  const cityFilter = {
    type: 'COMBO',
    entity: 'CITY',
    mode: 'CITY__ALL',
    input: '',
    page: 0,
    rows: 1000,
    extMap: { state_id: Number(stateId) },
  };

  const url =
    `/geo/eparchy-custom-combo/${encodeURIComponent(stateId)}` +
    `?customComboFilterModel=${encodeURIComponent(JSON.stringify(cityFilter))}`;

  const result = await api.get(url);

  try {
    console.log('[mresalat-cities]', stateId, JSON.stringify(result));
  } catch {
    console.log('[mresalat-cities]', stateId, result);
  }

  return result;
}
