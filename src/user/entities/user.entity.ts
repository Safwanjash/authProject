import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Role } from 'src/common/enums/role.enum';
import { Company } from 'src/company/entities/company.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  'id': string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, unique: true })
  'email': string;

  @Exclude({ toPlainOnly: true })
  @Column({ type: 'varchar', length: 255, select: false })
  'password': string;

  @Column({ type: 'varchar', length: 100 })
  'firstName': string;

  @Column({ type: 'varchar', length: 100 })
  'lastName': string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  'role': Role;

  @ManyToOne(() => Company, (company) => company.users, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'companyId' })
  'company': Company;

  @Column({ type: 'uuid', nullable: true })
  'companyId': string | null;

  @Column({ type: 'int', default: 0 })
  'tokenVersion': number;

  @Column({ type: 'boolean', default: true })
  'isActive': boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  'createdAt': Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  'updatedAt': Date;
}
