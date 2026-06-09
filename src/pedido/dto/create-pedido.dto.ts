import { ApiProperty } from '@nestjs/swagger';

export class CreatePedidoDto {
  @ApiProperty({ example: 2, description: 'Quantidade inteira' })
  qtInteira!: number;

  @ApiProperty({ example: 1, description: 'Quantidade meia entrada' })
  qtMeia!: number;

  @ApiProperty({ example: 75.00, description: 'Valor total do pedido' })
  valorTotal!: number;
}