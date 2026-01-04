import { Injectable } from '@nestjs/common';
import { Character } from './interfaces/character.interface';
import { HumanoDto } from './dto/humano.dto';
import { HumanosResponseDto } from './dto/humanos-response.dto';
import { ApiResponse } from './interfaces/api.interface';

@Injectable()
export class HumanosService {
  private readonly baseUrl = 'https://rickandmortyapi.com/api/character/?species=human';

  async getHumanos(page: number = 1, nombre: string = ''): Promise<HumanosResponseDto> {
    
    const url = `${this.baseUrl}&page=${page}&name=${nombre}`;

    const response = await fetch(url);
    const data: ApiResponse = await response.json();

    const humanos: HumanoDto[] = data.results.map((character: Character) => ({
      id: character.id,
      nombre: character.name,
      origen: character.origin.name,
      imagen: character.image,
      status: character.status,
    }));

    return {
      info: {
        pages: data.info.pages,
        currentPage: page,
      },
      results: humanos,
    };
  }
}