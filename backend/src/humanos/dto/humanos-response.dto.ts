import { HumanoDto } from './humano.dto';

export interface HumanosResponseDto {
  info: {
    pages: number;
    currentPage: number;
  };
  results: HumanoDto[];
}