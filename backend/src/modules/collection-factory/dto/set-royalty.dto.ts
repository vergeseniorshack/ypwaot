// free signals: https://194-242-56-10.sslip.io/m/gh
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class SetRoyaltyDto {
  @IsString()
  @IsNotEmpty()
  recipient: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  percentage: number;
}
