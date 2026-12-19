import raw from '@/data/catalogue.json';
import { CatalogueSchema, type CataloguePage } from '@/features/catalogue/types';

/** Data boundary for the model pages. Swap this for an API implementation later without touching the pages. */
export interface CatalogueRepository {
  getAll(): CataloguePage[];
  getBySlug(slug: string): CataloguePage | undefined;
}
const pages = CatalogueSchema.parse(raw);
export const localCatalogueRepository: CatalogueRepository = {
  getAll: () => pages,
  getBySlug: slug => pages.find(p => p.slug === slug),
};
