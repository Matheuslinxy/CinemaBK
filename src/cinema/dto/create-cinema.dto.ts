import { ApiProperty } from '@nestjs/swagger';

export class CreateCinemaDto {
  @ApiProperty({ example: 'Cinemark Shopping', description: 'Nome do cinema' })
  nome!: string;

  @ApiProperty({ example: 'Rua das Flores, 123', description: 'Endereço do cinema' })
  endereco!: string;
}