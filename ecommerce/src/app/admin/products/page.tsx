import Image from "next/image";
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
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Inventory
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              Manage Products
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Showing page {pagination.currentPage} of {pagination.totalPages} (
              {pagination.totalProducts} total products).
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            + Add Product
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-4 py-3.5">ID</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productList.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3.5 font-mono text-xs text-gray-500">
                    {product.id}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-gray-900">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex items-center gap-3 hover:text-blue-600"
                    >
                      <Image
                        src={product.image || "/images/logo.png"}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 shrink-0 rounded-md border border-gray-200 object-cover"
                      />
                      <span className="hover:underline">{product.name}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-gray-900">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-emerald-700">
                    {product.stock}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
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
