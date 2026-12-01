import { ConfigService } from '@nestjs/config';

export function getDbConnectionString(config: ConfigService): string {
  const username = config.get<string>('db.user');
  const password = config.get<string>('db.password');
  const host = config.get<string>('db.host');
  const port = config.get<number>('db.port');
  const databaseName = config.get<string>('db.name');
  const authDatabase = config.get<string>('db.authBase');

  return `mongodb://${username}:${password}@${host}:${port}/${databaseName}?authSource=${authDatabase}`;
}
