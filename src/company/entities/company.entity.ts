import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  'id': string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, unique: true })
  'name': string;

  @Column({ type: 'text', nullable: true })
  'description': string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  'address': string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  'phone': string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  'email': string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  'website': string | null;

  @Column({ type: 'boolean', default: true })
  'isActive': boolean;

  @OneToMany(() => User, (user) => user.company)
  'users': User[];

  @CreateDateColumn({ type: 'timestamp' })
  'createdAt': Date;

  @UpdateDateColumn({ type: 'timestamp' })
  'updatedAt': Date;
}
