import { httpClient } from '../httpClient'

export interface CreateMessageParams {
  name: string
  email: string
  message: string
}

export async function create(params: CreateMessageParams) {

  const { data } = await httpClient.post('/contact', params);

  return data;
}