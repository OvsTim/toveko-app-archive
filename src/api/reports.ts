import { apiClient } from './client';

/**
 * Downloads the standard report in XLSX format (docs/API.md §6).
 * Uses the global client; Authorization and X-Account-Id are applied by the interceptor.
 * Response is binary XLSX — no JSON schema.
 *
 * @returns Promise resolving to the raw XLSX file as ArrayBuffer
 */
export async function reportStandardXlsx(): Promise<ArrayBuffer> {
  const { data } = await apiClient.get<ArrayBuffer>('/reports/standard/xlsx', {
    responseType: 'arraybuffer',
  });
  return data;
}
