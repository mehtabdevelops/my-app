import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import AdminUI from "./ui";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?from=/admin");
  if (session.user.role !== "admin") redirect("/");

  await dbConnect();
  const products = await Product.find().lean();
  return <AdminUI initialProducts={JSON.parse(JSON.stringify(products))} />;
}