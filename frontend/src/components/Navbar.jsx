import { Link, NavLink } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Menu,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import { useState } from "react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const { wishlistCount } = useWishlist();

  const { cartItems } = useCart();

  const cartCount =
    cartItems?.reduce(
      (total, item) =>
        total + Number(item.quantity || 0),
      0
    ) || 0;

  // ======================================================
  // NAVIGATION
  // ======================================================

  const navItems = [
    {
      label: "Home",
      path: "/",
    },
    {
      label: "Explore",
      path: "/explore",
    },
    {
      label: "Categories",
      path: "/categories",
    },
    {
      label: "Creators",
      path: "/creators",
    },
    {
      label: "Custom Order",
      path: "/requirements",
    },
    {
      label: "Orders",
      path: "/orders",
    },
  ];

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-border">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="h-16 lg:h-20 flex items-center justify-between gap-4">

          {/* ==================================================
              LOGO
          ================================================== */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="font-display text-2xl sm:text-3xl text-ink shrink-0"
          >
            Craft
            <span className="text-amber">
              Connect
            </span>
          </Link>

          {/* ==================================================
              DESKTOP NAVIGATION
          ================================================== */}

          <nav className="hidden xl:flex items-center gap-5">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-ink font-semibold"
                      : "text-ink-soft hover:text-ink"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

          </nav>

          {/* ==================================================
              DESKTOP ACTIONS
          ================================================== */}

          <div className="hidden xl:flex items-center gap-2 shrink-0">

            {/* ==================================================
                LIKED CRAFTS
            ================================================== */}

            <Link
              to="/wishlist"
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-ink-soft hover:bg-white hover:text-rose transition-colors"
              aria-label="Liked crafts"
              title="Liked crafts"
            >
              <Heart
                size={19}
                className={
                  wishlistCount > 0
                    ? "text-rose fill-rose"
                    : ""
                }
              />

              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount > 99
                    ? "99+"
                    : wishlistCount}
                </span>
              )}
            </Link>

            {/* ==================================================
                CART
            ================================================== */}

            <Link
              to="/cart"
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-ink-soft hover:bg-white hover:text-ink transition-colors"
              aria-label="Shopping cart"
              title="Shopping cart"
            >
              <ShoppingBag size={19} />

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-dark text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount > 99
                    ? "99+"
                    : cartCount}
                </span>
              )}
            </Link>

            {/* ==================================================
                LOGIN
            ================================================== */}

            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-cream text-sm font-medium hover:bg-amber-dark transition-colors"
            >
              <LogIn size={15} />
              Login
            </Link>

            {/* ==================================================
                REGISTER
            ================================================== */}

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-medium hover:opacity-90 transition-all"
            >
              <UserPlus size={15} />
              Register
            </Link>

          </div>

          {/* ==================================================
              MOBILE / TABLET ACTIONS
          ================================================== */}

          <div className="flex xl:hidden items-center gap-1">

            {/* LIKED */}

            <Link
              to="/wishlist"
              onClick={closeMobileMenu}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-ink-soft"
              aria-label="Liked crafts"
            >
              <Heart
                size={19}
                className={
                  wishlistCount > 0
                    ? "text-rose fill-rose"
                    : ""
                }
              />

              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 min-w-[17px] h-[17px] px-1 rounded-full bg-rose text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount > 99
                    ? "99+"
                    : wishlistCount}
                </span>
              )}
            </Link>

            {/* CART */}

            <Link
              to="/cart"
              onClick={closeMobileMenu}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-ink-soft"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={19} />

              {cartCount > 0 && (
                <span className="absolute top-0 right-0 min-w-[17px] h-[17px] px-1 rounded-full bg-amber-dark text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount > 99
                    ? "99+"
                    : cartCount}
                </span>
              )}
            </Link>

            {/* MENU */}

            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen(
                  (previous) => !previous
                )
              }
              className="w-10 h-10 rounded-full flex items-center justify-center text-ink-soft"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>

          </div>

        </div>

        {/* ==================================================
            MOBILE MENU
        ================================================== */}

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-border py-5">

            <nav className="flex flex-col gap-1">

              {/* MAIN NAVIGATION */}

              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm ${
                      isActive
                        ? "bg-white font-semibold text-ink"
                        : "text-ink-soft hover:bg-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* ==================================================
                  LIKED CRAFTS
              ================================================== */}

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm text-ink-soft hover:bg-white"
              >
                <span className="flex items-center gap-3">
                  <Heart
                    size={17}
                    className={
                      wishlistCount > 0
                        ? "text-rose fill-rose"
                        : ""
                    }
                  />
                  Liked Crafts
                </span>

                {wishlistCount > 0 && (
                  <span className="text-xs font-semibold text-rose">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* ==================================================
                  CART
              ================================================== */}

              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm text-ink-soft hover:bg-white"
              >
                <span className="flex items-center gap-3">
                  <ShoppingBag size={17} />
                  Cart
                </span>

                {cartCount > 0 && (
                  <span className="text-xs font-semibold text-amber-dark">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* ==================================================
                  LOGIN
              ================================================== */}

              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-ink text-cream text-sm font-medium"
              >
                <LogIn size={16} />
                Login
              </Link>

              {/* ==================================================
                  REGISTER
              ================================================== */}

              <Link
                to="/register"
                onClick={closeMobileMenu}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-white text-sm font-medium"
              >
                <UserPlus size={16} />
                Register
              </Link>

            </nav>

          </div>
        )}

      </div>

    </header>
  );
}
