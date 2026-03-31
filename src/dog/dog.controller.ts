import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  //localhost:3000/cat/greet
  @Get('greet/:id')
  public introduce(@Param() params: any, @Query() query: any): string {
    // console.log('params:', request.params);
    // console.log('query:', request.query);
    console.log('params:', params);
    console.log('query:', query);

    return this.dogService.introduce();
  }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body:', body);

    return this.dogService.modifyDetail();
  }
}
