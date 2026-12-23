import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { assertOwner, getCurrentUserId } from './assert-owner';
import type { RequestWithUser } from './assert-owner';
import { LikeRdo } from './rdo/like.rdo';

@ApiTags('likes')
@Controller('posts/:postId/likes')
@UseFilters(AxiosExceptionFilter)
export class LikeController {
  constructor(private readonly httpService: HttpService) {}

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Like a post',
    description: 'Adds a like to the specified post for the authenticated user.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The post has been successfully liked.',
    type: LikeRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Post already liked.',
  })
  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post()
  public async create(@Param('postId') postId: string, @Req() req: Request) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Posts}/${postId}/likes`,
      req.body,
    );
    return data;
  }

  @ApiOperation({
    summary: 'Get post likes',
    description: 'Returns all likes of the specified post.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Likes list.',
    type: [LikeRdo],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
  @Get()
  public async index(@Param('postId') postId: string) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${postId}/likes`,
    );
    return data;
  }

  @ApiOperation({
    summary: 'Get like by ID',
    description: 'Returns a single like of the specified post.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiParam({
    name: 'id',
    description: 'Like ID',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Like found.',
    type: LikeRdo,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Like not found.',
  })
  @Get(':id')
  public async show(@Param('postId') postId: string, @Param('id') id: string) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${postId}/likes/${id}`,
    );
    return data;
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Delete a like',
    description: 'Removes a like owned by the authenticated user.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiParam({
    name: 'id',
    description: 'Like ID',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Like has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only delete your own likes.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Like not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(
    @Param('postId') postId: string,
    @Param('id') id: string,
    @Req() req: RequestWithUser,
  ) {
    const { data } = await this.httpService.axiosRef.get<{ userId: string }>(
      `${ApplicationServiceURL.Posts}/${postId}/likes/${id}`,
    );
    assertOwner(
      data.userId,
      getCurrentUserId(req),
      'You can only delete your own likes',
    );
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.Posts}/${postId}/likes/${id}`,
    );
  }
}
