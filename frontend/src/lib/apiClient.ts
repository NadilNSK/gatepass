import axios from 'axios';
import { env } from './env';

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export interface ServiceHealthResult {
  name: string;
  url: string;
  status: 'online' | 'offline';
  detail: string;
}

export async function checkServiceHealth(
  name: string,
  url: string,
): Promise<ServiceHealthResult> {
  try {
    const response = await axios.get(url, { timeout: 3000 });
    return {
      name,
      url,
      status: response.status >= 200 && response.status < 300 ? 'online' : 'offline',
      detail: typeof response.data?.status === 'string' ? response.data.status : 'reachable',
    };
  } catch {
    return {
      name,
      url,
      status: 'offline',
      detail: 'unreachable',
    };
  }
}
