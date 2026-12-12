// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class RecoverTransactionDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  strategy?: string;
}
