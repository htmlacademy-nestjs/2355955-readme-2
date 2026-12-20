import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { AddNewPostDto } from './dto/add-new-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostQueryDto } from './dto/post-query.dto';
import { PostSearchQueryDto } from './dto/post-search-query.dto';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { AXIOS_QUERY_PARAMS } from './http-query';

@Controller('posts')
@UseFilters(AxiosExceptionFilter)
export class PostController {
  constructor(private readonly httpService: HttpService) {}

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post()
  public async create(@Body() _dto: AddNewPostDto, @Req() req: Request) {
    const { data } = await this.httpService.axiosRef.post(
      ApplicationServiceURL.Posts,
      req.body,
    );
    return data;
  }

  @Get()
  public async index(@Query() query: PostQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      ApplicationServiceURL.Posts,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Get('feed')
  public async feed(@Query() query: PostQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/feed`,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return data;
  }

  @Get('search')
  public async search(@Query() query: PostSearchQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/search`,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Get('drafts')
  public async drafts(@Query() query: PostQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/drafts`,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return data;
  }

  @Get(':id')
  public async show(@Param('id') id: string) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${id}`,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post(':id/repost')
  public async repost(@Param('id') id: string, @Req() req: Request) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Posts}/${id}/repost`,
      req.body,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @Patch(':id')
  public async update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    const { data } = await this.httpService.axiosRef.patch(
      `${ApplicationServiceURL.Posts}/${id}`,
      updatePostDto,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(@Param('id') id: string) {
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.Posts}/${id}`,
    );
  }
}
