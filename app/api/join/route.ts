import { handle } from "@/lib/submit";

export const POST = (request: Request) => handle(request, "Members");
