import Link from "next/link";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import { getProducts } from "@/lib/services/product.service";

interface AdminProductsPageProps {
  searchParams: Promise<{
    page?: string | string[];
  }>;
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default async function AdminProductsPage({
  searchParams,
}: AdminProductsPageProps) {
  const resolvedParams = await searchParams;
  const rawPage = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;
  const page = rawPage ? Number.parseInt(rawPage, 10) || 1 : 1;

  const { data: productList, pagination } = await getProducts({
    page,
    limit: 12,
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-2xl border border-[#E8E0D5] bg-white p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32]">
              Admin Management · /admin/products
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#241E1A]">
              Manage Products
            </h1>
            <p className="mt-1 text-sm text-[#5E544C]">
              Showing page {pagination.currentPage} of {pagination.totalPages} (
              {pagination.totalProducts} total products).
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="rounded-full bg-[#C85A32] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B04A26]"
          >
            + Add Product
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E8E0D5]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#FAF7F2]">
              <tr className="border-b border-[#E8E0D5] text-xs font-semibold uppercase tracking-wider text-[#8C7F75]">
                <th className="px-4 py-3.5">ID</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2ECE4]">
              {productList.map((product) => (
                <tr key={product.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#8C7F75]">
                    {product.id}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#241E1A]">
                    <Link
                      href={`/products/${product.id}`}
                      className="hover:text-[#C85A32] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-[#5E544C]">
                    <span className="rounded-full bg-[#FDF2ED] px-2.5 py-0.5 text-xs font-medium text-[#C85A32]">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#241E1A]">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-4 py-3.5 text-[#2D5A4C] font-medium">
                    {product.stock}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded-full border border-[#D7CEC2] bg-white px-3.5 py-1.5 text-xs font-medium text-[#241E1A] hover:bg-[#FAF7F2]"
                      >
                        Edit
                      </Link>
                      <DeleteProductButton
                        productId={String(product.id)}
                        productName={product.name}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <p className="text-sm text-slate-600">
              Page{" "}
              <span className="font-semibold text-slate-900">
                {pagination.currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {pagination.totalPages}
              </span>
            </p>

            <div className="flex items-center gap-2">
              {pagination.hasPreviousPage ? (
                <Link
                  href={`/admin/products?page=${pagination.currentPage - 1}`}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Previous
                </Link>
              ) : (
                <span className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                  Previous
                </span>
              )}

              {pagination.hasNextPage ? (
                <Link
                  href={`/admin/products?page=${pagination.currentPage + 1}`}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Next
                </Link>
              ) : (
                <span className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                  Next
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
