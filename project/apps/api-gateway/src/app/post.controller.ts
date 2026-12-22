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
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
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
import { assertOwner, getCurrentUserId } from './assert-owner';
import type { RequestWithUser } from './assert-owner';
import { PostWithPaginationRdo } from './rdo/post-with-pagination.rdo';
import { AggregationService } from './aggregation.service';
import {
  POST_RDO_SWAGGER_MODELS,
  postRdoArraySchema,
  postRdoSchema,
} from './post-swagger';

@ApiTags('posts')
@ApiExtraModels(...POST_RDO_SWAGGER_MODELS)
@Controller('posts')
@UseFilters(AxiosExceptionFilter)
export class PostController {
  constructor(
    private readonly httpService: HttpService,
    private readonly aggregationService: AggregationService,
  ) {}

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Create a post',
    description:
      'Creates a new post for the authenticated user. Required fields depend on post type.',
  })
  @ApiBody({
    description:
      'Post payload. Required fields depend on type: video, text, quote, photo or link.',
    type: AddNewPostDto,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new post has been successfully created.',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post()
  public async create(@Body() _dto: AddNewPostDto, @Req() req: Request) {
    const { data } = await this.httpService.axiosRef.post(
      ApplicationServiceURL.Posts,
      req.body,
    );
    return this.aggregationService.enrichPost(data);
  }

  @ApiOperation({
    summary: 'Get published posts',
    description:
      'Returns a paginated list of published posts with author profiles, optional filters and sorting.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Posts list.',
    type: PostWithPaginationRdo,
  })
  @Get()
  public async index(@Query() query: PostQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      ApplicationServiceURL.Posts,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return this.aggregationService.enrichPaginatedPosts(data);
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Get personal feed',
    description:
      'Returns published posts from authors the authenticated user is subscribed to.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Personal feed of published posts.',
    type: PostWithPaginationRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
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
    return this.aggregationService.enrichPaginatedPosts(data);
  }

  @ApiOperation({
    summary: 'Search posts',
    description: 'Returns published posts whose titles match the search query.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Matching posts.',
    schema: postRdoArraySchema,
  })
  @Get('search')
  public async search(@Query() query: PostSearchQueryDto) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/search`,
      {
        params: query,
        ...AXIOS_QUERY_PARAMS,
      },
    );
    return this.aggregationService.enrichPosts(data);
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Get drafts',
    description: 'Returns draft posts of the authenticated user.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Personal list of draft posts.',
    type: PostWithPaginationRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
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
    return this.aggregationService.enrichPaginatedPosts(data);
  }

  @ApiOperation({
    summary: 'Get post by ID',
    description: 'Returns a single post by its identifier.',
  })
  @ApiParam({
    name: 'id',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Post found.',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
  @Get(':id')
  public async show(@Param('id') id: string) {
    const { data } = await this.httpService.axiosRef.get(
      `${ApplicationServiceURL.Posts}/${id}`,
    );
    return this.aggregationService.enrichPost(data);
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Repost a post',
    description:
      'Creates a repost of an existing post for the authenticated user.',
  })
  @ApiParam({
    name: 'id',
    description: 'Original post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Post has been successfully reposted.',
    schema: postRdoSchema,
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
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot repost own post.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Post already reposted.',
  })
  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post(':id/repost')
  public async repost(@Param('id') id: string, @Req() req: Request) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Posts}/${id}/repost`,
      req.body,
    );
    return this.aggregationService.enrichPost(data);
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Update a post',
    description: 'Updates a post owned by the authenticated user.',
  })
  @ApiParam({
    name: 'id',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Post has been successfully updated.',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only edit or delete your own posts.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Patch(':id')
  public async update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @Req() req: RequestWithUser,
  ) {
    await this.ensurePostOwner(id, req);
    const { data } = await this.httpService.axiosRef.patch(
      `${ApplicationServiceURL.Posts}/${id}`,
      updatePostDto,
    );
    return this.aggregationService.enrichPost(data);
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Delete a post',
    description: 'Deletes a post owned by the authenticated user.',
  })
  @ApiParam({
    name: 'id',
    description: 'Post ID',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Post has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only edit or delete your own posts.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(
    @Param('id') id: string,
    @Req() req: RequestWithUser,
  ) {
    await this.ensurePostOwner(id, req);
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.Posts}/${id}`,
    );
  }

  private async ensurePostOwner(id: string, req: RequestWithUser) {
    const { data } = await this.httpService.axiosRef.get<{ userId: string }>(
      `${ApplicationServiceURL.Posts}/${id}`,
    );
    assertOwner(
      data.userId,
      getCurrentUserId(req),
      'You can only edit or delete your own posts',
    );
  }
}
