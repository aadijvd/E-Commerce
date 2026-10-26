function formatPrice(price) {
  return `$ ${Number(price ?? 0).toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

function OrderSummary({
  cartTotal = 0,
  cartCount = 0,
  shippingPrice = 0,
  checkout = false,
  onCheckout,
  loading = false,
}) {
  const subtotal = Number(cartTotal) || 0;
  const shipping = Number(shippingPrice) || 0;
  const total = subtotal + shipping;

  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
      <h2 className="text-xl font-extrabold">Order Summary</h2>

      <p className="mt-1 text-sm text-gray-500">
        {cartCount} {cartCount === 1 ? "item" : "items"} in your order
      </p>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between gap-4 text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-gray-500">Shipping</span>
          <span className="font-semibold">
            {shippingPrice === null
              ? "Calculated at checkout"
              : formatPrice(shipping)}
          </span>
        </div>

        <div className="border-t border-dashed border-gray-200 pt-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold">Total</span>
            <span className="text-2xl font-extrabold text-blue-600">
              {formatPrice(total)}
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {checkout
              ? "Review your order before placing it."
              : "Final shipping charges will be confirmed at checkout."}
          </p>
        </div>
      </div>

      {checkout ? (
        <button
          type="submit"
          form="checkout-form"
          disabled={loading || cartCount === 0}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      ) : (
        <button
          type="button"
          onClick={onCheckout}
          disabled={cartCount === 0}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-md transition hover:bg-blue-700 disabled:opacity-60"
        >
          Proceed to Checkout
          <span aria-hidden="true">→</span>
        </button>
      )}

      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
        <span aria-hidden="true">🔒</span>
        Secure checkout experience
      </div>

      {!checkout && (
        <div className="mt-6 rounded-xl bg-blue-50 p-4">
          <p className="font-semibold text-blue-900">Need help?</p>
          <p className="mt-1 text-sm text-blue-800">
            Review your quantities before proceeding to checkout.
          </p>
        </div>
      )}
    </aside>
  );
}

export default OrderSummary;
