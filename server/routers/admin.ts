import { z } from "zod";
import { adminProcedure, router } from "../_core/trpc";
import { getAllUsers, getUserByEmail, setUserAsAdmin } from "../db";
import { TRPCError } from "@trpc/server";

export const adminRouter = router({
  listUsers: adminProcedure.query(async () => {
    return await getAllUsers();
  }),

  makeAdmin: adminProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      const user = await getUserByEmail(input.email);
      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "User with this email not found",
        });
      }

      if (user.role === "admin") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "User is already an admin",
        });
      }

      await setUserAsAdmin(user.id);
      return { success: true, message: `${input.email} is now an admin` };
    }),
});
