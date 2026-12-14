import { z } from 'zod';

export const ToolSchema = z.object({
  title: z.string().min(1),
  href: z.string().regex(/^[a-z0-9-]+\.html(#[a-z0-9-]+)?$/, 'href must be a legacy page file name'),
  tag: z.string().min(1),
  icon: z.string(),
  desc: z.string().min(1),
});

export const CategorySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  color: z.string().optional(),
  icon: z.string().optional(),
  key: z.string().optional(),
  blurb: z.string().min(1),
  tools: z.array(ToolSchema).optional(),
  soon: z.boolean().optional(),
  items: z.array(z.string()).optional(),
});

export const LibrarySchema = z.array(CategorySchema).superRefine((cats, ctx) => {
  const ids = new Set<string>();
  cats.forEach((c, i) => {
    if (ids.has(c.id)) ctx.addIssue({ code: 'custom', message: `duplicate category id ${c.id}`, path: [i] });
    ids.add(c.id);
  });
});

export type Tool = z.infer<typeof ToolSchema>;
export type Category = z.infer<typeof CategorySchema>;
