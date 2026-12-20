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
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { CommentQueryDto } from './dto/comment-query.dto';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { AXIOS_QUERY_PARAMS } from './http-query';

@Controller('posts/:postId/comments')
@UseFilters(AxiosExceptionFilter)
export class CommentController {
  constructor(private readonly httpService: HttpService) {}

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post()
  public async create(
    @Param('postId') postId: string,
    @Body() _dto: CreateCommentDto,
    @Req() req: Request,
  ) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Posts}/${postId}/comments`,
      req.body,
    );
    return data;
  }

  @Get()
  public async index(
    @Param('postId') postId: string,
    @Query() query: CommentQueryDto,
  ) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${postId}/comments`,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return data;
  }

  @Get(':id')
  public async show(
    @Param('postId') postId: string,
    @Param('id') id: string,
  ) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @Patch(':id')
  public async update(
    @Param('postId') postId: string,
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
  ) {
    const { data } = await this.httpService.axiosRef.patch(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
      updateCommentDto,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(
    @Param('postId') postId: string,
    @Param('id') id: string,
  ) {
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
    );
  }
}
