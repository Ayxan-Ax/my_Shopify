import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validations";

type Ctx = {params: Promise<{id: string}>};

async function findProduct(params:Ctx["params"]) {
    const id = Number((await params).id);
    if(!Number.isInteger(id)) return null;
    return prisma.product.findUnique({ where: { id } });
    
}

export async function GET(_req: Request,{params}: Ctx){
    const product = await findProduct(params);
    if(!product) return NextResponse.json({error: "Mehsul tapilmadi"},{status: 400})
    return NextResponse.json(product);
}

export async function PUT(req: Request, { params }: Ctx) {
  const product = await findProduct(params);
  if (!product) return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });

  const parsed = productSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Yanlış məlumat", issues: parsed.error.issues },
      { status: 400 }
    );
  }
  const updated = await prisma.product.update({
    where: { id: product.id },
    data: parsed.data,
  });
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request,{params}:Ctx){
    const product = await findProduct(params)
      if (!product) return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });
  await prisma.product.delete({ where: { id: product.id } });
  return new NextResponse(null, { status: 204 });
}