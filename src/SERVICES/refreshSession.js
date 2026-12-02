import axios from 'axios';
import { API_URL } from '../constants';

let inFlight = null;

export function sharedRefreshSession({ onAccessToken }) {
  if (inFlight) return inFlight;

  inFlight = axios
    .post(`${API_URL}/api/auth/refresh`, {}, { withCredentials: true })
    .then((res) => {
      const data = res.data?.data;
      if (data?.accessToken) {
        onAccessToken?.(data.accessToken);
      }
      return data;
    })
    .finally(() => {
      inFlight = null;
    });

  return inFlight;
}