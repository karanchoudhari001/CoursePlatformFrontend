import { axiosInstance } from './axiosInstance';

/**
 * Custom baseQuery using the shared axiosInstance (which handles
 * access token attach + refresh-on-401).
 *
 * Usage in createApi:
 *   baseQuery: axiosBaseQuery()
 *
 * Query endpoints return:
 *   { url: '/courses', method: 'GET', params }
 *   { url: '/courses/:id', method: 'GET', data }
 */
export const axiosBaseQuery =
  ({ baseUrl } = { baseUrl: '' }) =>
  async ({ url, method = 'GET', data, params, headers }, { signal }) => {
    try {
      const result = await axiosInstance({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
        signal,
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };