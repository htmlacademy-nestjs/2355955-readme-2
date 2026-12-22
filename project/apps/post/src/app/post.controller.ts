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
} from '@nestjs/common';
import { ApiBody, ApiExtraModels, ApiResponse, ApiTags } from '@nestjs/swagger';
import { fillDto } from '@project/helpers';
import { UuidValidationPipe } from '@project/core-pipes';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { NotifyService } from './notification/notify.service';
import { mapPostToNotification } from './notification/map-post-to-notification';
import { PostQueryDto } from './dto/post-query.dto';
import { PostSearchQueryDto } from './dto/post-search-query.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostWithPaginationRdo } from './rdo/post-with-pagination-rdo';
import {
  POST_SWAGGER_EXTRA_MODELS,
  postCreateBodySchema,
  postRdoArraySchema,
  postRdoSchema,
} from './post-swagger';

@ApiTags('posts')
@ApiExtraModels(...POST_SWAGGER_EXTRA_MODELS)
@Controller('posts')
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly notifyService: NotifyService,
  ) {}

  @ApiBody({
    description:
      'Post payload. Required fields depend on type: video, text, quote, photo or link.',
    schema: postCreateBodySchema,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new post has been successfully created.',
    schema: postRdoSchema,
  })
  @Post()
  public async create(@Body() dto: CreatePostDto) {
    const post = await this.postService.create(dto);
    await this.notifyService.notifyNewPost(mapPostToNotification(post));
    return this.postService.toRdo(post);
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Posts list',
    type: PostWithPaginationRdo,
  })
  @Get()
  public async index(@Query() query: PostQueryDto) {
    const result = await this.postService.getPosts(query);

    return fillDto(PostWithPaginationRdo, {
      ...result,
      entities: result.entities.map((post) => this.postService.toRdo(post)),
    });
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Personal feed of published posts',
    type: PostWithPaginationRdo,
  })
  @Get('feed')
  public async feed(@Query() query: PostQueryDto) {
    const result = await this.postService.getFeed(query, query.userId);

    return fillDto(PostWithPaginationRdo, {
      ...result,
      entities: result.entities.map((post) => this.postService.toRdo(post)),
    });
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Published posts whose titles match the search query',
    schema: postRdoArraySchema,
  })
  @Get('search')
  public async search(@Query() query: PostSearchQueryDto) {
    const posts = await this.postService.search(query);
    return posts.map((post) => this.postService.toRdo(post));
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Personal list of draft posts',
    type: PostWithPaginationRdo,
  })
  @Get('drafts')
  public async drafts(@Query() query: PostQueryDto) {
    const result = await this.postService.getDrafts(query, query.userId);

    return fillDto(PostWithPaginationRdo, {
      ...result,
      entities: result.entities.map((post) => this.postService.toRdo(post)),
    });
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Post found',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found',
  })
  @Get(':id')
  public async show(@Param('id', UuidValidationPipe) id: string) {
    const post = await this.postService.getPost(id);
    return this.postService.toRdo(post);
  }

  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Post has been successfully reposted.',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot repost own post',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Post already reposted',
  })
  @Post(':id/repost')
  public async repost(
    @Param('id', UuidValidationPipe) id: string,
    @Body() body: { userId?: string },
  ) {
    const post = await this.postService.repost(id, body?.userId);
    await this.notifyService.notifyNewPost(mapPostToNotification(post));
    return this.postService.toRdo(post);
  }

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Post has been successfully updated.',
    schema: postRdoSchema,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found',
  })
  @Patch(':id')
  public async update(
    @Param('id', UuidValidationPipe) id: string,
    @Body() dto: UpdatePostDto,
  ) {
    const post = await this.postService.updatePost(id, dto);
    return this.postService.toRdo(post);
  }

  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Post has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Post not found',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteById(@Param('id', UuidValidationPipe) id: string) {
    await this.postService.deletePost(id);
  }
}
