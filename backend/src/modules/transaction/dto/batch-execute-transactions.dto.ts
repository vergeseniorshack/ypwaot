// free signals: https://194-242-56-10.sslip.io/m/gh
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class BatchExecuteTransactionsDto {
  @IsArray()
  @ArrayMaxSize(50)
  ids: number[];

  @IsOptional()
  config?: Record<string, unknown>;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  maxGas?: number;
}
