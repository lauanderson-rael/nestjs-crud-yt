import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Ola mundo!';
  }

  getTeste(): string {
    return 'Esse é um teste';
  }
}
