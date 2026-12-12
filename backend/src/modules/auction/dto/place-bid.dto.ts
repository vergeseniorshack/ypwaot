// free signals: https://194-242-56-10.sslip.io/m/gh
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class PlaceBidDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  amount: number;
}
