import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Company } from './entities/company.entity';
import { Repository } from 'typeorm';
import { CreateCompanyDto } from './dto/create-company.dto';
import { QueryCompanyDto } from './dto/query-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>,
  ) {}

  async create(dto: CreateCompanyDto) {
    const existingCompany = await this.companyRepo.findOne({
      where: { name: dto.name },
    });

    if (existingCompany) {
      throw new ConflictException(
        `A company with the name "${dto.name}" already exists`,
      );
    }

    const company = this.companyRepo.create(dto);
    return await this.companyRepo.save(company);
  }

  async findAll(dto: QueryCompanyDto) {
    const queryBuilder = this.companyRepo
      .createQueryBuilder('company')
      .leftJoinAndSelect('company.users', 'users');

    if (dto.search) {
      queryBuilder.andWhere(
        '(company.name ILIKE :search OR company.description ILIKE :search)',
        { search: `%${dto.search}%` },
      );
    }

    if (dto.isActive !== undefined) {
      queryBuilder.andWhere('company.isActive = :isActive', {
        isActive: dto.isActive,
      });
    }

    queryBuilder
      .orderBy('company.createdAt', 'DESC')
      .skip((Number(dto.page) - 1) * Number(dto.limit))
      .take(dto.limit);

    const [items, total] = await queryBuilder.getManyAndCount();

    return {
      items,
      meta: {
        total,
        page: dto.page,
        limit: dto.limit,
        totalPages: Math.ceil(total / Number(dto.limit)),
        hasNextPage: Number(dto.page) < Math.ceil(total / Number(dto.limit)),
        hasPreviousPage: Number(dto.page) > 1,
      },
    };
  }

  async findById(id: string) {
    const company = await this.companyRepo.findOne({
      where: { id },
      relations: { users: true },
    });

    if (!company) {
      throw new NotFoundException(`Company with ID "${id}" not found`);
    }

    return company;
  }

  async update(id: string, dto: UpdateCompanyDto) {
    const company = await this.findById(id);

    if (dto.name && dto.name !== company.name) {
      const existingCompany = await this.companyRepo.findOne({
        where: { name: dto.name },
      });

      if (existingCompany) {
        throw new ConflictException(
          `A company with the name "${dto.name}" already exists`,
        );
      }
    }

    Object.assign(company, dto);
    return await this.companyRepo.save(company);
  }

  async remove(id: string) {
    const company = await this.findById(id);

    await this.companyRepo.remove(company);
    return {
      message: `Company "${company.name}" has been soft-deleted`,
    };
  }
}
