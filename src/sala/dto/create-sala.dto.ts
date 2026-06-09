import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty({ example: 1, description: 'Número da sala' })
  numero!: number;

  @ApiProperty({ example: 100, description: 'Capacidade da sala' })
  capacidade!: number;

  @ApiProperty({ example: 1, description: 'ID do cinema' })
  cinemaId!: number;
}