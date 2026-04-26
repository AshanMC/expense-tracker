import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column('decimal', { precision: 12, scale: 2 })
  amount!: number;

  @Column()
  date!: string;

  @Column()
  type!: 'income' | 'expense';
}