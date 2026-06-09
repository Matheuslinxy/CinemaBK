import { ApiProperty } from '@nestjs/swagger';

export class CreateLancheComboDto {
  @ApiProperty({ example: 'Combo Pipoca Grande', description: 'Nome do combo' })
  nome!: string;

  @ApiProperty({ example: 'Pipoca grande e refrigerante', description: 'Descrição do combo' })
  descricao!: string;

  @ApiProperty({ example: 25.00, description: 'Valor unitário' })
  valorUnitario!: number;

  @ApiProperty({ example: 2, description: 'Quantidade de unidades' })
  qtUnidade!: number;

  @ApiProperty({ example: 50.00, description: 'Subtotal' })
  subtotal!: number;

  @ApiProperty({ example: 1, description: 'ID do pedido', required: false })
  pedidoId?: number;
}