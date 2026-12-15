import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function handleError(err: unknown) {
  if (err instanceof ZodError) {
    return NextResponse.json(
      { error: "Yanlış məlumat", issues: err.issues },
      { status: 400 }
    );
  }
  if (err instanceof SyntaxError) {
    return NextResponse.json({ error: "JSON səhvdir" }, { status: 400 });
  }
  console.error("[API ERROR]", err);
  return NextResponse.json({ error: "Server xətası" }, { status: 500 });
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response>;

export function withErrorHandling<C = unknown>(handler: Handler<C>) {
  return async (req: Request, ctx: C) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      return handleError(err);
    }
  };
}