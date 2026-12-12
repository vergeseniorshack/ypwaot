// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// ── Idempotency Module ───────────────────────────────────────────────────────

import { Module, Global } from '@nestjs/common';
import { IdempotencyService } from './idempotency.service';

@Global()
@Module({
  providers: [IdempotencyService],
  exports: [IdempotencyService],
})
export class IdempotencyModule {}
