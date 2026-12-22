import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserRole } from './enum/user-roles.enum.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @Column({ unique: true })
  email: string;
  @Column()
  password: string;
  @Column({
    name: 'user_type',
    type: 'enum',
    enum: UserRole,
    default: UserRole.CLIENT,
  })
  userType: UserRole;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @Column({ default: true })
  active: boolean;
}
