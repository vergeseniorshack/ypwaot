// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsISO8601,
} from 'class-validator';

export class CreateAuctionDto {
  @IsString()
  @IsOptional()
  currency?: string;

  @IsString()
  @IsOptional()
  auctionType?: string;
  @IsString()
  @IsNotEmpty()
  nftContractId: string;

  @IsString()
  @IsNotEmpty()
  nftTokenId: string;

  @Type(() => Number)
  @IsNumber()
  startPrice: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  reservePrice?: number;

  /**
   * Minimum raise over the current highest bid. Required by the contract, which
   * also bounds it against `min_bid_increment_bps` of the starting price.
   */
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  bidIncrement?: number;

  @IsISO8601()
  @IsOptional()
  startTime?: string;

  @IsISO8601()
  @IsNotEmpty()
  endTime: string;
}
