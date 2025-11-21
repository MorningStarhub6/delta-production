import { z } from "zod";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { deleteFile, getFileById, getFiles, updateFile, uploadFile } from "../db";
import { storagePut } from "../storage";
import { TRPCError } from "@trpc/server";

export const filesRouter = router({
  list: publicProcedure.query(async () => {
    return await getFiles();
  }),

  getById: publicProcedure.input(z.number()).query(async ({ input }) => {
    const file = await getFileById(input);
    if (!file) {
      throw new TRPCError({ code: "NOT_FOUND", message: "File not found" });
    }
    return file;
  }),

  upload: adminProcedure
    .input(
      z.object({
        fileName: z.string().min(1),
        description: z.string().optional(),
        fileContent: z.string(), // base64 encoded
        mimeType: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        // Decode base64 to buffer
        const buffer = Buffer.from(input.fileContent, "base64");
        const fileSize = buffer.length;

        // Generate unique file key
        const timestamp = Date.now();
        const randomSuffix = Math.random().toString(36).substring(7);
        const fileKey = `files/${ctx.user.id}/${timestamp}-${randomSuffix}-${input.fileName}`;

        // Upload to S3
        const { url } = await storagePut(fileKey, buffer, input.mimeType);

        // Save to database
        const result = await uploadFile({
          fileName: input.fileName,
          fileKey,
          fileUrl: url,
          description: input.description || null,
          fileSize,
          mimeType: input.mimeType,
          uploadedBy: ctx.user.id,
        });

        return { success: true, url };
      } catch (error) {
        console.error("File upload error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to upload file",
        });
      }
    }),

  update: adminProcedure
    .input(
      z.object({
        id: z.number(),
        description: z.string().optional(),
        fileName: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const file = await getFileById(input.id);
      if (!file) {
        throw new TRPCError({ code: "NOT_FOUND", message: "File not found" });
      }

      const updateData: any = {};
      if (input.description !== undefined) updateData.description = input.description;
      if (input.fileName !== undefined) updateData.fileName = input.fileName;

      await updateFile(input.id, updateData);
      return { success: true };
    }),

  delete: adminProcedure.input(z.number()).mutation(async ({ input }) => {
    const file = await getFileById(input);
    if (!file) {
      throw new TRPCError({ code: "NOT_FOUND", message: "File not found" });
    }

    await deleteFile(input);
    return { success: true };
  }),
});
