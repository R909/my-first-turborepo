import {initTRPC} from "@trpc/server";

export const trpcContext = initTRPC.create();

export const router = trpcContext.router;

export const publicProcedure = trpcContext.procedure;