// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { RetryQueueEntry } from '../storage.types';

export interface RetryQueue {
  enqueue(entry: RetryQueueEntry): Promise<void>;
  getEntries?(): RetryQueueEntry[];
}
