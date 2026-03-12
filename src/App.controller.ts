import { Controller, Get } from '@nestjs/common';

@Controller('/app')
export class AppController {
  @Get('/root')
  getRootRoute(): string {
    return 'hi there';
  }

  @Get('/bye')
  getBye(): string {
    return 'hi bye';
  }
}
