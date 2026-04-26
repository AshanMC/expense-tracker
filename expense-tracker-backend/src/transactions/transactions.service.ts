import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { Transaction } from './entities/transaction.entity';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionsRepository: Repository<Transaction>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const transaction = this.transactionsRepository.create(createTransactionDto);
    return this.transactionsRepository.save(transaction);
  }

  async findAll(search?: string) {
    const transactions = await this.transactionsRepository.find({
      where: search
        ? [
            { title: ILike(`%${search}%`) },
            { date: ILike(`%${search}%`) },
          ]
        : undefined,
      order: { id: 'DESC' },
    });

    if (!search) {
      return transactions;
    }

    const searchLower = search.toLowerCase();

    return transactions.filter(
      (item) =>
        item.title.toLowerCase().includes(searchLower) ||
        item.date.toLowerCase().includes(searchLower) ||
        item.type.toLowerCase().includes(searchLower) ||
        item.amount.toString().includes(searchLower),
    );
  }

  async findOne(id: number) {
    const transaction = await this.transactionsRepository.findOne({
      where: { id },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async update(id: number, updateTransactionDto: UpdateTransactionDto) {
    const transaction = await this.findOne(id);
    Object.assign(transaction, updateTransactionDto);
    return this.transactionsRepository.save(transaction);
  }

  async remove(id: number) {
    const transaction = await this.findOne(id);
    await this.transactionsRepository.remove(transaction);

    return {
      message: 'Transaction deleted successfully',
    };
  }

  async getSummary() {
    const transactions = await this.transactionsRepository.find();

    const totalIncome = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalSpent = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const remaining = totalIncome - totalSpent;

    return {
      totalIncome,
      totalSpent,
      remaining,
    };
  }
}