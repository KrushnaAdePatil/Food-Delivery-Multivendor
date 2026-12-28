"use client";

import React from "react";
import Link from "next/link";
import { Clock, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import { formatCurrency, formatOrderDate } from "@/lib/format";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default function OrdersPage() {
  const { orders, reorder } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Orders" }]} />
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915]">
          Order History
        </h1>
        <p className="text-sm text-[#6B6056] mt-1">
          Track active deliveries or reorder your past favorites in one click.
        </p>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No orders yet"
          description="When you place your first order on Annapurna, it will appear right here."
          actionLabel="Start Exploring"
          actionHref="/restaurants"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-[#E8DFD3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#1E1915]">{order.id}</span>
                  <OrderStatusBadge status={order.status} />
                  <span className="text-xs text-[#6B6056]">
                    {formatOrderDate(order.createdAt)}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#1E1915] mt-1">
                  {order.restaurantName}
                </p>
                <p className="text-xs text-[#6B6056] mt-0.5">
                  {order.items.map((i) => `${i.quantity}× ${i.item.name}`).join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-bold text-base text-[#1E1915]">
                  {formatCurrency(order.total)}
                </span>
                <Link
                  href={`/order/${order.id}`}
                  className="px-3.5 py-2 rounded-xl bg-[#F7EFE3] hover:bg-[#EFE3D2] text-[#1E1915] text-xs font-semibold"
                >
                  Track
                </Link>
                <button
                  onClick={() => reorder(order)}
                  className="px-3.5 py-2 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
