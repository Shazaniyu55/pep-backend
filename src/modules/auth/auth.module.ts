import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { User } from '@modules/core/entities/user.entity';
import { Broker } from '@broker/broker';
import { RandomnessUtil } from '@shared/utils/encryption/randomness.util';
import { Role } from '@modules/core/entities/role.entity';
import { UserRepository } from '@adapters/repositories/user.repository';
import { HashingUtil } from '@shared/utils/hashing/hashing.utils';
import { BcryptHashingUtil } from '@shared/utils/hashing/bcrypt.utils';



@Module({
  imports: [
    TypeOrmModule.forFeature([  User,  Role]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('common.auth.jwt.accessSecret'),
        signOptions: { expiresIn: configService.get<string>('common.auth.jwt.accessExpiresIn') },
      }),
    }),
  ],
  controllers: [],
  providers: [
    Broker,
    UserRepository,

     {
          provide: HashingUtil,
          useClass: BcryptHashingUtil,
    },
    RandomnessUtil,

  ],
  exports: [ UserRepository],
})
export class AuthModule {}
