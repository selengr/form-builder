'use server';

import { api } from '@/services/axios/actionWapper';

const profileComboFilter = {
  type: 'COMBO',
  entity: 'QUESTIONS',
  mode: 'QUESTIONS_IN_FORM_BUILDER__ALL',
  input: '',
  page: 0,
  rows: 100,
};

function profileComboUrl(path: string) {
  return `${path}?customComboFilterModel=${encodeURIComponent(JSON.stringify(profileComboFilter))}`;
}

export async function getMresalatEducationComboAction() {
  return api.get(profileComboUrl('/user/info/education/custom-combo'));
}

export async function getMresalatJobComboAction() {
  return api.get(profileComboUrl('/user/info/job/custom-combo'));
}