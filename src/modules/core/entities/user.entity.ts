import { Column, DeleteDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { UserRole, UserStatus } from '../../../types/enums';
import { BaseEntity } from './base.entity';
import { Role } from './role.entity';
import { IsDateString } from 'class-validator';

@Entity('users')
export class User extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'varchar' })
  email: string;

  @Exclude({ toPlainOnly: true })
  @Column({ type: 'varchar', nullable: true })
  password: string;

  @Column({ type: 'varchar' })
  userName: string;


  @Exclude({ toPlainOnly: true })
  @Column({ type: 'uuid', nullable: true })
  roleId: string;

  @ManyToOne(() => Role, (role) => role.users, { eager: false })
  @JoinColumn({ name: 'roleId' })
  rolepep: Role;

  @Column({ type: 'varchar', enum: UserRole, default: UserRole.PASSENGER })
  role: UserRole;

  @Column({ type: 'varchar', enum: UserStatus, default: UserStatus.PENDING })
  status: UserStatus;

  @Column({ type: 'boolean', default: false })
  isEmailVerified: boolean;


  @Column({ type: 'varchar', nullable: true })
  profileImage: string;

  @Column({ type: 'varchar', nullable: true })
  goal: string;

  @Column({ type: 'jsonb', nullable: true })
  activeStatus: any[];

  @Column({ type: 'jsonb', nullable: true })
  plan: any[];

  @Column({ type: 'varchar', nullable: true })
  fmcToken: string;

  @Column({ type: 'varchar', nullable: true })
  deleteReason: string;


  @Exclude({ toPlainOnly: true })
  @Column({ type: 'varchar', nullable: true })
  otpCode: string;

  @IsDateString()
  @Exclude({ toPlainOnly: true })
  @DeleteDateColumn()
  dob?: Date;



  @Column({ type: 'timestamp with time zone', nullable: true })
  otpExpiresAt: Date;


  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @Exclude({ toPlainOnly: true })
  @Column({ type: 'integer', default: 0 })
  otpAttempts: number;


  @Column({ type: 'varchar', nullable: true })
  weight: string;

  @Column({ type: 'varchar', nullable: true })
  height: string;

  @Column({ type: 'varchar', nullable: true })
  age: string;

  @Column({ type: 'varchar', nullable: true })
  gender: string;


}
