import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Avatar', description: 'Título do filme' })
  titulo!: string;

  @ApiProperty({ example: 'Um marine vai para um planeta alienígena', description: 'Sinopse do filme' })
  sinopse!: string;

  @ApiProperty({ example: '12 anos', description: 'Classificação indicativa' })
  classificacao!: string;

  @ApiProperty({ example: '2h 42min', description: 'Duração do filme' })
  duracao!: string;

  @ApiProperty({ example: 'Sam Worthington, Zoe Saldana', description: 'Elenco do filme' })
  elenco!: string;

  @ApiProperty({ example: 'Ficção Científica', description: 'Gênero do filme' })
  genero!: string;

  @ApiProperty({ example: '2026-06-01T00:00:00.000Z', description: 'Data de início de exibição' })
  dataIniciaExibicao!: Date;

  @ApiProperty({ example: '2026-06-30T00:00:00.000Z', description: 'Data final de exibição' })
  dataFinalExibicao!: Date;

  @ApiProperty({ example: 1, description: 'ID do cinema' })
  cinemaId!: number;
}