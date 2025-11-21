import { z } from "zod";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import { createNews, deleteNews, getNews, getNewsById, updateNews } from "../db";
import { TRPCError } from "@trpc/server";

export const newsRouter = router({
  list: publicProcedure.query(async () => {
    return await getNews();
  }),

  getById: publicProcedure.input(z.number()).query(async ({ input }) => {
    const newsItem = await getNewsById(input);
    if (!newsItem) {
      throw new TRPCError({ code: "NOT_FOUND", message: "News not found" });
    }
    return newsItem;
  }),

  create: adminProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        content: z.string().min(1),
        excerpt: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      await createNews({
        title: input.title,
        content: input.content,
        excerpt: input.excerpt || null,
        createdBy: ctx.user.id,
      });

      return { success: true };
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        content: z.string().optional(),
        excerpt: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const newsItem = await getNewsById(input.id);
      if (!newsItem) {
        throw new TRPCError({ code: "NOT_FOUND", message: "News not found" });
      }

      const updateData: any = {};
      if (input.title !== undefined) updateData.title = input.title;
      if (input.content !== undefined) updateData.content = input.content;
      if (input.excerpt !== undefined) updateData.excerpt = input.excerpt;

      await updateNews(input.id, updateData);
      return { success: true };
    }),

  delete: adminProcedure.input(z.number()).mutation(async ({ input }) => {
    const newsItem = await getNewsById(input);
    if (!newsItem) {
      throw new TRPCError({ code: "NOT_FOUND", message: "News not found" });
    }

    await deleteNews(input);
    return { success: true };
  }),
});
