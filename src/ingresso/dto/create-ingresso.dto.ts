import { ApiProperty } from '@nestjs/swagger';

export class CreateIngressoDto {
  @ApiProperty({ example: 30.00, description: 'Valor inteira' })
  valorInteira!: number;

  @ApiProperty({ example: 15.00, description: 'Valor meia entrada' })
  valorMeia!: number;

  @ApiProperty({ example: 45.00, description: 'Valor total' })
  valorTotal!: number;

  @ApiProperty({ example: 1, description: 'ID da sessão' })
  sessaoId!: number;
}