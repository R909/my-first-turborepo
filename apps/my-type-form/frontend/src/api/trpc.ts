// import { trpc } from "@trpc/react-query";
import { createTRPCClient,httpBatchLink } from "@trpc/client";

import type {AppRouter} from "../../../backend/src/trpc/routers/auth.router.ts";

export const trpcClient = createTRPCClient<AppRouter>({
    links: [
        httpBatchLink({
            url: "http://localhost:5000/trpc",
        }),
    ],
});