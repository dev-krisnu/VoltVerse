import raw from '@/data/library.json';
import { LibrarySchema, type Category } from '@/features/library/schema';

/** Data boundary: pages call this, never the JSON. A future API implementation replaces it without touching the pages. */
export interface LibraryRepository {
  getCategories(): Promise<Category[]>;
}

export const localLibraryRepository: LibraryRepository = {
  async getCategories() {
    return LibrarySchema.parse(raw);
  },
};
