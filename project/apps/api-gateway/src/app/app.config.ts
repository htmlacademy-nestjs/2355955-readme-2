export enum ApplicationServiceURL {
  Users = 'http://localhost:3333/api/auth',
  Posts = 'http://localhost:3334/api/posts',
  PostUsers = 'http://localhost:3334/api/users',
}

export const HTTP_CLIENT_MAX_REDIRECTS = 5;
export const HTTP_CLIENT_TIMEOUT = 5000;
