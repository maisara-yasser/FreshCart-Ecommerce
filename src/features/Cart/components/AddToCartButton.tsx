"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ShoppingCartPlus } from "lucide-react";
import type { ProductInterface } from "../../Products/interfaces/product.interface";
import { Button } from "@/components/ui/button";
import { addToCart } from "../actions/add-cart.actions";
import toast from "react-hot-toast";

export default function AddToCartButton({
  isProductItem,
  product,
}: {
  isProductItem: boolean;
  product: ProductInterface;
}) {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: addToCart,
    onSuccess: () => {
      toast.success('Item added Successfully');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (error) => {
      toast.error(error.message || 'Login first');
    },
  });

  function addToCartFun() {
    mutate(product._id);
  }

  return (
    <div className={isProductItem ? "flex flex-col items-center" : "w-full"}>
      <Button
        onClick={addToCartFun}
        className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#059669] text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-400 ${isProductItem ? "size-10 min-h-10 shrink-0 px-2 py-2" : "h-11 w-full px-3"}`}
        type="button"
      >
        {!isProductItem ?
          <>
            <ShoppingCartPlus aria-hidden="true" className="size-5" />
            Add To cart
          </>
          :
          <ShoppingCartPlus aria-hidden="true" className="size-5" />
        }

      </Button>
    </div>
  );
}
