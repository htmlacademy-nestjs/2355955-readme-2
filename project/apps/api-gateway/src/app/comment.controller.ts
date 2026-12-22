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
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { CommentQueryDto } from './dto/comment-query.dto';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { AXIOS_QUERY_PARAMS } from './http-query';
import { assertOwner, getCurrentUserId } from './assert-owner';
import type { RequestWithUser } from './assert-owner';
import { CommentRdo } from './rdo/comment.rdo';
import { CommentWithPaginationRdo } from './rdo/comment-with-pagination.rdo';

@ApiTags('comments')
@Controller('posts/:postId/comments')
@UseFilters(AxiosExceptionFilter)
export class CommentController {
  constructor(private readonly httpService: HttpService) {}

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Create a comment',
    description: 'Adds a comment to the specified post.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new comment has been successfully created.',
    type: CommentRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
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

  @ApiOperation({
    summary: 'Get post comments',
    description: 'Returns a paginated list of comments for the specified post.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Comments list.',
    type: CommentWithPaginationRdo,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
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

  @ApiOperation({
    summary: 'Get comment by ID',
    description: 'Returns a single comment of the specified post.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiParam({
    name: 'id',
    description: 'Comment ID',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Comment found.',
    type: CommentRdo,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Comment not found.',
  })
  @Get(':id')
  public async show(@Param('postId') postId: string, @Param('id') id: string) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
    );
    return data;
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Update a comment',
    description: 'Updates a comment owned by the authenticated user.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiParam({
    name: 'id',
    description: 'Comment ID',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Comment has been successfully updated.',
    type: CommentRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only edit or delete your own comments.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Comment not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Patch(':id')
  public async update(
    @Param('postId') postId: string,
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
    @Req() req: RequestWithUser,
  ) {
    await this.ensureCommentOwner(postId, id, req);
    const { data } = await this.httpService.axiosRef.patch(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
      updateCommentDto,
    );
    return data;
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Delete a comment',
    description: 'Deletes a comment owned by the authenticated user.',
  })
  @ApiParam({
    name: 'postId',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiParam({
    name: 'id',
    description: 'Comment ID',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Comment has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only edit or delete your own comments.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Comment not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(
    @Param('postId') postId: string,
    @Param('id') id: string,
    @Req() req: RequestWithUser,
  ) {
    await this.ensureCommentOwner(postId, id, req);
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
    );
  }

  private async ensureCommentOwner(
    postId: string,
    id: string,
    req: RequestWithUser,
  ) {
    const { data } = await this.httpService.axiosRef.get<{ userId: string }>(
      `${ApplicationServiceURL.Posts}/${postId}/comments/${id}`,
    );
    assertOwner(
      data.userId,
      getCurrentUserId(req),
      'You can only edit or delete your own comments',
    );
  }
}
