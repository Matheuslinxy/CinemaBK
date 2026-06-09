import { ApiProperty } from '@nestjs/swagger';

export class CreateSessaoDto {
  @ApiProperty({ example: '2026-06-10T19:00:00.000Z', description: 'Horário da sessão' })
  horarioExibicao!: Date;

  @ApiProperty({ example: 1, description: 'ID do filme' })
  filmeId!: number;

  @ApiProperty({ example: 1, description: 'ID da sala' })
  salaId!: number;

  @ApiProperty({ example: 1, description: 'ID do cinema' })
  cinemaId!: number;
}