import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Ola mundo! Esse projeto é uma API REST com NestJS e Prisma.';
  }

  getTeste(): string {
    return 'Esse é um teste';
  }
}
