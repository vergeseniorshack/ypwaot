// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { TransactionState } from '../enums/transaction-state.enum';

export class TransactionQueryDto {
  @IsOptional()
  @IsEnum(TransactionState)
  state?: TransactionState;

  @IsOptional()
  @IsString()
  nftId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number;
}
