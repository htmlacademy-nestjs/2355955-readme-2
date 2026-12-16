import { storageConfig } from './storage-config';

describe('storageConfig', () => {
  it('should work', () => {
    expect(storageConfig()).toEqual('storage-config');
  });
});
