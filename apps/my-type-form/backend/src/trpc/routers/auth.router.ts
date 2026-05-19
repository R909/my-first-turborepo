import { z } from "zod";
import { router, publicProcedure } from "../trpc.js";

export const authRouter = router({
  login: publicProcedure
    .input(
      z.object({
        email: z.string(),
        password: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      return {
        success: true,
        user: {
          email: input.email,
        },
      };
    }),
});