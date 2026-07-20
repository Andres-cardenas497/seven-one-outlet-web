import AboutPage from "./pages/AboutPage";
import { CATALOG } from "../data/products";
import { useState, useEffect, useRef } from "react";
import {
  Search, Heart, ShoppingBag, Menu, X, ChevronDown,
  Truck, RefreshCw, Shield, Zap, ArrowLeft, Plus, Minus, Trash2,
  Check, SlidersHorizontal, CreditCard, MapPin, ChevronRight, Lock, Star,
  Images
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SizeOption {
  size: string;
  stock: number;
}

interface ColorOption { 
  name: string;
  hex: string;
  sizes: SizeOption[];
  images: [string, string];
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  gender: "mujer" | "hombre" | "unisex";
  originalPrice: number;
  salePrice: number;
  discount: number;
  colors: ColorOption[];
  sizes: string[];
  stock: number;
  images: [string, string];
  isNew: boolean;
  description: string;
  material: string;
}

interface CartItem {
  product: Product;
  size: string;
  color: ColorOption;
  quantity: number;
  key: string;
}

type View = "catalog" | "product" | "checkout" | "success" | "about";

interface FilterState {
  categories: string[];
  genders: string[];
  sizes: string[];
  brands: string[];
  maxPrice: number;
  inStockOnly: boolean;
}



const ALL_CATEGORIES = ["Hoodies Cerrado", "Hoodie Abierto","Cuello Redondo" ];
const ALL_BRANDS = ["Seven One Creativos"];
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL",];

// ─── Utilities ────────────────────────────────────────────────────────────────

function getStockInfo(stock: number): { label: string; color: string } | null {
  if (stock === 0) return { label: "AGOTADO", color: "text-muted-foreground" };
  if (stock === 1) return { label: "¡Última unidad!", color: "text-accent" };
  if (stock <= 3) return { label: `Solo quedan ${stock}`, color: "text-accent" };
  if (stock <= 5) return { label: "Pocas unidades", color: "text-amber-600" };
  return null;
}

function fmtPrice(n: number) {
  return `$${n.toLocaleString("es-CO")}`;
}

function applyFilters(products: Product[], filters: FilterState, search: string): Product[] {
  return products.filter(p => {
    if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
    if (filters.genders.length > 0 && !filters.genders.includes(p.gender)) return false;
    if (filters.sizes.length > 0 && !p.sizes.some(s => filters.sizes.includes(s))) return false;
    if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;
    if (p.salePrice > filters.maxPrice) return false;
    if (filters.inStockOnly && p.stock === 0) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

// ─── ProductCard ──────────────────────────────────────────────────────────────

function ProductCard({
  product, onSelect, onAddToCart, isFavorite, onToggleFavorite
}: {
  product: Product;
  onSelect: () => void;
  onAddToCart: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const sold = product.stock === 0;
  const stockInfo = getStockInfo(product.stock);

  return (
    <div className={`group relative bg-card border border-border transition-all duration-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] ${sold ? "opacity-60" : ""}`}>
      {/* Image */}
      <div
        className="relative overflow-hidden bg-muted cursor-pointer"
        style={{ aspectRatio: "3/4" }}
        onClick={sold ? undefined : onSelect}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? "opacity-0" : "opacity-100"}`}
        />
        <img
          src={product.images[1]}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Top-left badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 tracking-wider">
            -{product.discount}%
          </span>
          {product.isNew && (
            <span className="bg-foreground text-background text-[10px] font-bold px-2 py-0.5 tracking-wider">
              NUEVO
            </span>
          )}
        </div>

        {/* Sold out overlay */}
        {sold && (
          <div className="absolute inset-0 bg-white/75 flex items-center justify-center z-10">
            <span className="bg-foreground text-background text-xs font-bold tracking-[0.2em] px-4 py-2">
              AGOTADO
            </span>
          </div>
        )}

        {/* Favorite */}
        <button
          onClick={e => { e.stopPropagation(); onToggleFavorite(); }}
          className="absolute top-2 right-2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm transition-all duration-200 hover:bg-white hover:scale-110"
          aria-label="Agregar a favoritos"
        >
          <Heart className={`w-3.5 h-3.5 transition-all ${isFavorite ? "fill-accent text-accent" : "text-foreground"}`} />
        </button>
      </div>

      {/* Info */}
      <div className="p-3 pt-3">
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5 font-medium">{product.brand}</p>
        <h3
          className="text-sm font-medium text-foreground mb-2 leading-snug cursor-pointer hover:underline underline-offset-2"
          onClick={sold ? undefined : onSelect}
        >
          {product.name}
        </h3>

        {/* Color swatches */}
        <div className="flex gap-1.5 mb-2">
          {product.colors.slice(0, 5).map(c => (
            <div
              key={c.name}
              title={c.name}
              className="w-3 h-3 rounded-full border border-border flex-shrink-0"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {product.colors.length > 5 && <span className="text-[10px] text-muted-foreground">+{product.colors.length - 5}</span>}
        </div>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1 mb-2.5">
          {product.sizes.slice(0, 6).map(s => (
            <span key={s} className="text-[10px] border border-border px-1.5 py-0.5 text-muted-foreground leading-none">
              {s}
            </span>
          ))}
          {product.sizes.length > 6 && <span className="text-[10px] text-muted-foreground self-center">+{product.sizes.length - 6}</span>}
        </div>

        {/* Prices */}
        <div className="flex items-baseline gap-2 mb-1.5">
          <span className="text-base font-semibold text-foreground">{fmtPrice(product.salePrice)}</span>
          <span className="text-xs text-muted-foreground line-through">{fmtPrice(product.originalPrice)}</span>
        </div>

        {/* Stock indicator */}
        {stockInfo && !sold && (
          <div className={`flex items-center gap-1 mb-2.5 ${stockInfo.color}`}>
            <Zap className="w-3 h-3 flex-shrink-0" />
            <span className="text-[11px] font-semibold">{stockInfo.label}</span>
          </div>
        )}
        {!stockInfo && !sold && <div className="mb-2.5" />}

        {/* Action */}
        {!sold ? (
          <button
            onClick={onSelect}
            className="w-full bg-foreground text-background text-[11px] font-bold tracking-[0.15em] py-2.5 hover:bg-foreground/85 active:scale-[0.98] transition-all duration-150"
          >
            COMPRAR
          </button>
        ) : (
          <div className="w-full bg-muted text-muted-foreground text-[11px] font-bold tracking-[0.15em] py-2.5 text-center cursor-not-allowed">
            AGOTADO
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

function Header({
  cartCount, favCount, onCartOpen, onHome, onAbout, search, onSearch
}: {
  cartCount: number;
  favCount: number;
  onCartOpen: () => void;
  onHome: () => void;
  onAbout: () => void;
  search: string;
  onSearch: (v: string) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Promo bar */}
      <div className="bg-foreground text-background text-[11px] text-center py-2 px-4 tracking-widest font-medium">
        ⚡ OUTLET — HASTA 40% DE DESCUENTO · ENTREGA EN 24–72H
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex items-center h-14 gap-4">
            {/* Logo */}
            <button
              onClick={onHome}
              className="flex-shrink-0 font-['Anton'] text-xl tracking-wider text-foreground hover:opacity-70 transition-opacity"
            >
              SEVEN ONE
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6 ml-8">
              {["Outlet", "Sobre nosotros"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item === "Sobre nosotros") {
                      onAbout();
                    } else {
                      onHome();
                    }
                  }}
                  className="text-xs font-medium tracking-wider text-foreground/60 hover:text-foreground transition-colors uppercase"
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex-1" />

            {/* Desktop search */}
            <div className="hidden md:flex items-center">
              {searchOpen ? (
                <div className="flex items-center border border-foreground">
                  <input
                    autoFocus
                    value={search}
                    onChange={e => onSearch(e.target.value)}
                    placeholder="Buscar productos..."
                    className="text-xs px-3 py-1.5 w-52 outline-none bg-transparent placeholder:text-muted-foreground"
                  />
                  <button onClick={() => { setSearchOpen(false); onSearch(""); }} className="px-2 text-muted-foreground hover:text-foreground">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="p-2 text-foreground/60 hover:text-foreground transition-colors">
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-1">
              <button className="hidden md:flex p-2 text-foreground/60 hover:text-foreground transition-colors relative">
                <Heart className="w-4 h-4" />
                {favCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-accent text-white text-[8px] font-bold flex items-center justify-center">
                    {favCount}
                  </span>
                )}
              </button>
              <button
                onClick={onCartOpen}
                className="flex items-center gap-1.5 p-2 text-foreground/60 hover:text-foreground transition-colors relative"
                aria-label="Carrito"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="w-4 h-4 bg-accent text-white text-[9px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 text-foreground/60 hover:text-foreground"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between px-4 h-14 border-b border-border">
            <span className="font-['Anton'] text-xl tracking-wider">SEVEN ONE</span>
            <button onClick={() => setMobileOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <input
                value={search}
                onChange={e => onSearch(e.target.value)}
                placeholder="Buscar..."
                className="w-full border border-border px-4 py-3 text-sm outline-none focus:border-foreground transition-colors"
              />
            </div>
            {[
              {
                label: "OUTLET",
                action: onHome,
              },
              {
                label: "SOBRE NOSOTROS",
                action: onAbout,
              },
            ].map((item) => (
               <button
                   key={item.label}
                   onClick={() => {
                      setMobileOpen(false);
                      item.action();
                  }}
                  className="w-full text-left px-4 py-4 border-b border-border text-sm font-medium tracking-wider uppercase text-foreground/70 hover:text-foreground"
                  >
                    {item.label}
                  </button>
                ))}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroBanner({ onShop }: { onShop: () => void }) {
  return (
    <div className="relative w-full overflow-hidden bg-neutral-900" style={{ height: "min(90vh, 700px)" }}>
      <img
        src="/images/sobreNosotros/Instalaciones/areas/banner_pag.webp"
        alt="Fashion outlet"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative h-full flex flex-col justify-end px-8 md:px-16 pb-16 md:pb-20 max-w-[1440px] mx-auto">
        <div className="max-w-lg">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-3 font-medium">
            Stock real · Entrega a dimicilio
          </p>
          <h1 className="font-['Anton'] text-white leading-none mb-4"
            style={{ fontSize: "clamp(4rem, 10vw, 8rem)" }}>
            OUTLET SEVEN ONE
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light mb-2">
            Hasta <span className="text-accent font-semibold">40% de descuento</span>
          </p>
          <p className="text-white/50 text-sm mb-8">
            Solo aparecen productos con stock disponible. Cuando se agota, desaparece.
          </p>
          <button
            onClick={onShop}
            className="inline-flex items-center gap-3 bg-white text-foreground px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white/90 active:scale-[0.98] transition-all"
          >
            COMPRAR AHORA
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────

function TrustBar() {
  const items = [
    { icon: <Zap className="w-5 h-5" />, label: "Entrega inmediata", sub: "Stock disponible ahora" },
    { icon: <Truck className="w-5 h-5" />, label: "Envío 24–72h", sub: "interrapidisimo" },
    { icon: <RefreshCw className="w-5 h-5" />, label: "Cambios fáciles", sub: "10 días sin preguntas" },
    { icon: <Shield className="w-5 h-5" />, label: "Pago seguro", sub: "Encriptación SSL" },
  ];
  return (
    <div className="border-b border-border bg-secondary">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {items.map(({ icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3 py-4 px-4 md:px-6">
              <div className="text-foreground/40 flex-shrink-0">{icon}</div>
              <div>
                <p className="text-xs font-semibold text-foreground tracking-wide">{label}</p>
                <p className="text-[11px] text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Filter Sidebar ───────────────────────────────────────────────────────────

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-border py-4">
      <button
        className="flex items-center justify-between w-full text-left mb-3"
        onClick={() => setOpen(o => !o)}
      >
        <span className="text-xs font-bold tracking-widest uppercase text-foreground">{title}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && children}
    </div>
  );
}

function FilterCheckbox({
  label, checked, onChange
}: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group mb-1.5">
      <div
        className={`w-3.5 h-3.5 border flex-shrink-0 flex items-center justify-center transition-all ${checked ? "bg-foreground border-foreground" : "border-border group-hover:border-foreground"}`}
        onClick={onChange}
      >
        {checked && <Check className="w-2.5 h-2.5 text-white" />}
      </div>
      <span className="text-xs text-foreground/70 group-hover:text-foreground transition-colors">{label}</span>
    </label>
  );
}

function FilterSidebar({
  filters, onChange, onReset, total
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onReset: () => void;
  total: number;
}) {
  const toggle = (key: "categories" | "genders" | "sizes" | "brands", val: string) => {
    const arr = filters[key];
    onChange({ ...filters, [key]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] });
  };

  const activeCount = filters.categories.length + filters.genders.length + filters.sizes.length + filters.brands.length + (filters.inStockOnly ? 1 : 0) + (filters.maxPrice < 200 ? 1 : 0);

  return (
    <aside className="w-56 flex-shrink-0">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-foreground">
          Filtros {activeCount > 0 && <span className="text-accent">({activeCount})</span>}
        </span>
        {activeCount > 0 && (
          <button onClick={onReset} className="text-[11px] text-muted-foreground hover:text-foreground underline underline-offset-2">
            Limpiar
          </button>
        )}
      </div>
      <p className="text-[11px] text-muted-foreground mb-4">{total} productos</p>

      <FilterSection title="Categoría">
        {ALL_CATEGORIES.map(cat => (
          <FilterCheckbox key={cat} label={cat} checked={filters.categories.includes(cat)} onChange={() => toggle("categories", cat)} />
        ))}
      </FilterSection>

      <FilterSection title="Género">
        {(["mujer", "hombre", "unisex"] as const).map(g => (
          <FilterCheckbox key={g} label={g.charAt(0).toUpperCase() + g.slice(1)} checked={filters.genders.includes(g)} onChange={() => toggle("genders", g)} />
        ))}
      </FilterSection>

      <FilterSection title="Talla">
        <div className="flex flex-wrap gap-1.5">
          {["XS", "S", "M", "L", "XL", "XXL"].map(s => (
            <button
              key={s}
              onClick={() => toggle("sizes", s)}
              className={`text-[11px] px-2 py-1 border transition-all ${filters.sizes.includes(s) ? "bg-foreground text-background border-foreground" : "border-border text-foreground/60 hover:border-foreground"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Marca">
        {ALL_BRANDS.map(b => (
          <FilterCheckbox key={b} label={b} checked={filters.brands.includes(b)} onChange={() => toggle("brands", b)} />
        ))}
      </FilterSection>

      <FilterSection title="Precio máximo">
        <div className="space-y-2">
          {[30000, 100000, 150000, 200000, 300000].map(p => (
            <button
              key={p}
              onClick={() => onChange({ ...filters, maxPrice: p })}
              className={`flex items-center gap-2.5 w-full text-left group ${filters.maxPrice === p ? "text-foreground" : ""}`}
            >
              <div className={`w-3.5 h-3.5 border flex-shrink-0 flex items-center justify-center ${filters.maxPrice === p ? "bg-foreground border-foreground" : "border-border group-hover:border-foreground"}`}>
                {filters.maxPrice === p && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span className="text-xs text-foreground/70 group-hover:text-foreground">
               Hasta {fmtPrice(p)}
              </span>
            </button>
          ))}
        </div>
      </FilterSection>

      <div className="pt-4">
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <div
            className={`w-3.5 h-3.5 border flex-shrink-0 flex items-center justify-center transition-all ${filters.inStockOnly ? "bg-foreground border-foreground" : "border-border group-hover:border-foreground"}`}
            onClick={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })}
          >
            {filters.inStockOnly && <Check className="w-2.5 h-2.5 text-white" />}
          </div>
          <span className="text-xs font-semibold text-foreground">Solo disponibles</span>
        </label>
      </div>
    </aside>
  );
}

// ─── Cart Sidebar ─────────────────────────────────────────────────────────────

function CartSidebar({
  isOpen, onClose, items, onQty, onRemove, onCheckout
}: {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}) {
  const subtotal = items.reduce((s, i) => s + i.product.salePrice * i.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      {/* Panel */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase">Mi Carrito</h2>
            {items.length > 0 && <p className="text-xs text-muted-foreground">{items.length} {items.length === 1 ? "artículo" : "artículos"}</p>}
          </div>
          <button onClick={onClose} className="p-1 text-foreground/50 hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm font-medium text-foreground mb-1">Tu carrito está vacío</p>
              <p className="text-xs text-muted-foreground mb-6">Encuentra las mejores ofertas en nuestro outlet</p>
              <button onClick={onClose} className="text-xs underline underline-offset-2 text-foreground hover:text-foreground/70">
                Seguir comprando
              </button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {items.map(item => (
                <div key={item.key} className="flex gap-3 p-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover flex-shrink-0 bg-muted"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">{item.product.brand}</p>
                    <p className="text-xs font-medium text-foreground leading-snug mb-1 line-clamp-2">{item.product.name}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] text-muted-foreground">Talla: {item.size}</span>
                      <div className="w-3 h-3 rounded-full border border-border" style={{ backgroundColor: item.color.hex }} />
                      <span className="text-[11px] text-muted-foreground">{item.color.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button onClick={() => onQty(item.key, -1)} className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                        <button onClick={() => onQty(item.key, 1)} className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{fmtPrice(item.product.salePrice * item.quantity)}</span>
                        <button onClick={() => onRemove(item.key)} className="text-muted-foreground hover:text-accent transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Subtotal</span>
              <span className="text-lg font-bold">{fmtPrice(subtotal)}</span>
            </div>
            <p className="text-[11px] text-muted-foreground mb-4">Envío calculado al finalizar compra</p>
            <button
              onClick={onCheckout}
              className="w-full bg-foreground text-background py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-foreground/85 transition-colors mb-3"
            >
              FINALIZAR COMPRA
            </button>
            <button onClick={onClose} className="w-full py-2.5 border border-border text-xs font-medium tracking-wider uppercase hover:bg-muted transition-colors">
              SEGUIR COMPRANDO
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Product Detail ───────────────────────────────────────────────────────────

function ProductDetailView({
  product, onBack, onAddToCart, isFavorite, onToggleFavorite, relatedProducts, onSelectRelated
}: {
  product: Product;
  onBack: () => void;
  onAddToCart: (size: string, color: ColorOption) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  relatedProducts: Product[];
  onSelectRelated: (p: Product) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [activeImg, setActiveImg] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const selectedSizeOption = selectedColor.sizes.find(
  item => item.size === selectedSize
);
  const selectedStock = selectedSizeOption?.stock ?? 0;
  const sold = selectedSize !== null && selectedStock === 0;

const stockInfo =
  selectedSize === null
    ? null
    : getStockInfo(selectedStock);

  useEffect(() => {
    setSelectedSize(null);
    setSelectedColor(product.colors[0]);
    setActiveImg(0);
    setAdded(false);
    setSizeError(false);
  }, [product.id]);

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return; }
    onAddToCart(selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-6">
        <button onClick={onBack} className="hover:text-foreground transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" /> Outlet
        </button>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="aspect-[3/4] bg-muted overflow-hidden">
            <img
              src={selectedColor.images[activeImg]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-2">
            {selectedColor.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-16 h-20 border-2 overflow-hidden flex-shrink-0 transition-all ${activeImg === i ? "border-foreground" : "border-border hover:border-foreground/40"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="bg-accent text-accent-foreground text-[11px] font-bold px-2 py-0.5 tracking-wider">-{product.discount}%</span>
            {product.isNew && <span className="bg-foreground text-background text-[11px] font-bold px-2 py-0.5 tracking-wider">NUEVO</span>}
          </div>

          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1 font-medium">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-medium text-foreground mb-4 leading-tight">{product.name}</h1>

          {/* Rating placeholder */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className={`w-3.5 h-3.5 ${i <= 4 ? "fill-foreground text-foreground" : "text-border fill-border"}`} />)}
            </div>
            <span className="text-xs text-muted-foreground">(128 reseñas)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-foreground">{fmtPrice(product.salePrice)}</span>
            <span className="text-lg text-muted-foreground line-through">{fmtPrice(product.originalPrice)}</span>
          </div>

          {/* Stock */}
          {stockInfo && (
            <div className={`flex items-center gap-2 mb-4 ${sold ? "text-muted-foreground" : "text-accent"}`}>
              <Zap className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm font-semibold">{stockInfo.label}</span>
            </div>
          )}

          {/* Colors */}
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest mb-2.5 text-foreground">
              Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span>
            </p>
            <div className="flex gap-2">
              {product.colors.map(c => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor.name === c.name ? "border-foreground scale-110" : "border-border hover:border-foreground/40"}`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs font-bold uppercase tracking-widest text-foreground">Talla</p>
              <button className="text-xs underline underline-offset-2 text-muted-foreground hover:text-foreground">Guía de tallas</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedColor.sizes.map(({ size, stock }) => (
              <button
                key={size}
                type="button"
                disabled={stock === 0}
                onClick={() => {
                  if (stock > 0) {
                    setSelectedSize(size);
                    setSizeError(false);
                  }
                }}
                className={`min-w-[3rem] px-3 py-2 border text-xs font-medium transition-all ${
                  selectedSize === size
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground hover:border-foreground"
                } ${
                  stock === 0
                    ? "opacity-40 cursor-not-allowed line-through"
                    : "cursor-pointer"
                }`}
              >
                {size}
             </button>
              ))}
            </div>
            {sizeError && <p className="text-accent text-xs mt-2">Por favor, selecciona una talla</p>}
          </div>

          {/* CTA */}
          {!sold ? (
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200 flex items-center justify-center gap-2 ${added ? "bg-green-600 text-white" : "bg-foreground text-background hover:bg-foreground/85 active:scale-[0.98]"}`}
              >
                {added ? (<><Check className="w-4 h-4" />AÑADIDO AL CARRITO</>) : "AGREGAR AL CARRITO"}
              </button>
              <button
                onClick={onToggleFavorite}
                className={`border px-4 transition-all ${isFavorite ? "border-accent text-accent bg-accent/5" : "border-border text-foreground hover:border-foreground"}`}
                aria-label="Favoritos"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? "fill-accent" : ""}`} />
              </button>
            </div>
          ) : (
            <div className="py-4 bg-muted text-center text-xs font-bold tracking-[0.15em] uppercase text-muted-foreground mb-6 cursor-not-allowed">
              AGOTADO
            </div>
          )}

          {/* Delivery info */}
          <div className="border border-border p-4 space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold">Entrega en 24–48h</p>
                <p className="text-[11px] text-muted-foreground">Gratis en pedidos superiores a €50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold">Cambios y devoluciones</p>
                <p className="text-[11px] text-muted-foreground">30 días sin preguntas</p>
              </div>
            </div>
          </div>

          {/* Product details */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-2">Descripción</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-2">Material</p>
              <p className="text-sm text-muted-foreground">{product.material}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-6 text-foreground">También te puede gustar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.slice(0, 4).map(p => (
              <div
                key={p.id}
                className="cursor-pointer group"
                onClick={() => onSelectRelated(p)}
              >
                <div className="aspect-[3/4] bg-muted overflow-hidden mb-2">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{p.brand}</p>
                <p className="text-xs font-medium text-foreground leading-snug mb-1">{p.name}</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-semibold">{fmtPrice(p.salePrice)}</span>
                  <span className="text-xs text-muted-foreground line-through">{fmtPrice(p.originalPrice)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Checkout ─────────────────────────────────────────────────────────────────

interface CheckoutData {
  name: string; email: string; phone: string;
  address: string; city: string; zip: string; country: string;
  shipping: "standard" | "express";
  payment: "card" | "paypal";
  cardNumber: string; cardExpiry: string; cardCvv: string; cardName: string;
}

function CheckoutView({
  items, onBack, onSuccess
}: {
  items: CartItem[];
  onBack: () => void;
  onSuccess: () => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<CheckoutData>({
    name: "", email: "", phone: "",
    address: "", city: "", zip: "", country: "España",
    shipping: "standard", payment: "card",
    cardNumber: "", cardExpiry: "", cardCvv: "", cardName: ""
  });

  const set = (k: keyof CheckoutData, v: string) => setData(d => ({ ...d, [k]: v }));

  const subtotal = items.reduce((s, i) => s + i.product.salePrice * i.quantity, 0);
  const shippingCost = data.shipping === "express" ? 5.99 : subtotal >= 50 ? 0 : 3.99;
  const total = subtotal + shippingCost;

  const inputCls = "w-full border border-border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors bg-transparent placeholder:text-muted-foreground";
  const labelCls = "block text-[11px] font-bold uppercase tracking-widest text-foreground mb-1";

  const steps = ["Información", "Envío y pago", "Confirmar"];

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
      {/* Back */}
      <button onClick={onBack} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> Volver al carrito
      </button>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-10 max-w-md">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className={`flex items-center gap-2 ${i + 1 <= step ? "text-foreground" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 flex items-center justify-center text-[11px] font-bold border ${i + 1 < step ? "bg-foreground text-background border-foreground" : i + 1 === step ? "border-foreground text-foreground" : "border-border"}`}>
                {i + 1 < step ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className="text-[11px] font-medium hidden sm:block whitespace-nowrap">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px mx-3 ${i + 1 < step ? "bg-foreground" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        {/* Form */}
        <div>
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-6">Información personal</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Nombre completo *</label>
                  <input className={inputCls} value={data.name} onChange={e => set("name", e.target.value)} placeholder="Ana García" />
                </div>
                <div>
                  <label className={labelCls}>Teléfono</label>
                  <input className={inputCls} value={data.phone} onChange={e => set("phone", e.target.value)} placeholder="+34 600 000 000" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Email *</label>
                <input className={inputCls} type="email" value={data.email} onChange={e => set("email", e.target.value)} placeholder="ana@ejemplo.com" />
              </div>
              <div className="border-t border-border pt-5">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Dirección de envío</h3>
                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Dirección *</label>
                    <input className={inputCls} value={data.address} onChange={e => set("address", e.target.value)} placeholder="Calle Mayor 24, 3º A" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Ciudad *</label>
                      <input className={inputCls} value={data.city} onChange={e => set("city", e.target.value)} placeholder="Madrid" />
                    </div>
                    <div>
                      <label className={labelCls}>Código postal *</label>
                      <input className={inputCls} value={data.zip} onChange={e => set("zip", e.target.value)} placeholder="28001" />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>País</label>
                    <select className={inputCls} value={data.country} onChange={e => set("country", e.target.value)}>
                      <option>España</option>
                      <option>Portugal</option>
                      <option>Francia</option>
                      <option>Alemania</option>
                    </select>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!data.name || !data.email || !data.address || !data.city || !data.zip}
                className="w-full bg-foreground text-background py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-foreground/85 transition-colors disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed mt-4"
              >
                CONTINUAR
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-6">Envío y método de pago</h2>

              {/* Shipping */}
              <div>
                <p className={labelCls + " mb-3"}>Método de envío</p>
                <div className="space-y-2">
                  {[
                    { key: "standard", label: "Envío estándar", sub: "3–5 días hábiles", price: subtotal >= 50 ? "Gratis" : "€3.99" },
                    { key: "express", label: "Envío express", sub: "24–48h garantizado", price: "€5.99" },
                  ].map(opt => (
                    <label key={opt.key} className={`flex items-center justify-between border p-4 cursor-pointer transition-all ${data.shipping === opt.key ? "border-foreground bg-muted/40" : "border-border hover:border-foreground/40"}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${data.shipping === opt.key ? "border-foreground" : "border-border"}`}>
                          {data.shipping === opt.key && <div className="w-2 h-2 rounded-full bg-foreground" />}
                        </div>
                        <div>
                          <p className="text-xs font-semibold">{opt.label}</p>
                          <p className="text-[11px] text-muted-foreground">{opt.sub}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold">{opt.price}</span>
                      <input type="radio" className="hidden" checked={data.shipping === opt.key} onChange={() => set("shipping", opt.key)} />
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment */}
              <div>
                <p className={labelCls + " mb-3"}>Método de pago</p>
                <div className="flex gap-2 mb-4">
                  {[{ key: "card", label: "Tarjeta" }, { key: "paypal", label: "PayPal" }].map(opt => (
                    <button
                      key={opt.key}
                      onClick={() => set("payment", opt.key)}
                      className={`flex-1 py-3 border text-xs font-semibold transition-all ${data.payment === opt.key ? "bg-foreground text-background border-foreground" : "border-border text-foreground hover:border-foreground"}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {data.payment === "card" && (
                  <div className="space-y-3">
                    <div>
                      <label className={labelCls}>Número de tarjeta</label>
                      <input className={inputCls} value={data.cardNumber} onChange={e => set("cardNumber", e.target.value)} placeholder="0000 0000 0000 0000" maxLength={19} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Caducidad</label>
                        <input className={inputCls} value={data.cardExpiry} onChange={e => set("cardExpiry", e.target.value)} placeholder="MM/AA" maxLength={5} />
                      </div>
                      <div>
                        <label className={labelCls}>CVV</label>
                        <input className={inputCls} value={data.cardCvv} onChange={e => set("cardCvv", e.target.value)} placeholder="123" maxLength={3} type="password" />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Titular de la tarjeta</label>
                      <input className={inputCls} value={data.cardName} onChange={e => set("cardName", e.target.value)} placeholder="ANA GARCIA" />
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <Lock className="w-3 h-3" /> Pago seguro con encriptación SSL de 256 bits
                    </div>
                  </div>
                )}

                {data.payment === "paypal" && (
                  <div className="border border-border p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Serás redirigido a PayPal para completar tu pago</p>
                    <div className="inline-flex items-center gap-2 text-[#003087] font-bold text-lg">
                      <span>Pay</span><span className="text-[#009cde]">Pal</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-border text-xs font-bold tracking-wider uppercase hover:bg-muted transition-colors">
                  ATRÁS
                </button>
                <button onClick={() => setStep(3)} className="flex-1 bg-foreground text-background py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-foreground/85 transition-colors">
                  REVISAR PEDIDO
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-6">Confirmar pedido</h2>
              <div className="space-y-4 border border-border p-5 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-bold mb-0.5">Dirección de envío</p>
                    <p className="text-sm text-muted-foreground">{data.name}</p>
                    <p className="text-sm text-muted-foreground">{data.address}, {data.city} {data.zip}</p>
                    <p className="text-sm text-muted-foreground">{data.country}</p>
                  </div>
                </div>
                <div className="border-t border-border pt-4 flex items-start gap-3">
                  <Truck className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-bold mb-0.5">Método de envío</p>
                    <p className="text-sm text-muted-foreground">{data.shipping === "standard" ? "Estándar (3–5 días)" : "Express (24–48h)"}</p>
                  </div>
                </div>
                <div className="border-t border-border pt-4 flex items-start gap-3">
                  <CreditCard className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-bold mb-0.5">Pago</p>
                    <p className="text-sm text-muted-foreground">
                      {data.payment === "card" ? `Tarjeta terminada en ${data.cardNumber.slice(-4) || "****"}` : "PayPal"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-4 border border-border text-xs font-bold tracking-wider uppercase hover:bg-muted transition-colors">
                  ATRÁS
                </button>
                <button onClick={onSuccess} className="flex-1 bg-accent text-accent-foreground py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-accent/90 transition-colors">
                  FINALIZAR COMPRA
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-secondary border border-border p-6 h-fit">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Resumen del pedido</h3>
          <div className="space-y-3 mb-5">
            {items.map(item => (
              <div key={item.key} className="flex gap-3">
                <div className="relative">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-18 object-cover" style={{ height: "72px" }} />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] font-bold flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium leading-snug line-clamp-2 mb-1">{item.product.name}</p>
                  <p className="text-[11px] text-muted-foreground">Talla: {item.size} · {item.color.name}</p>
                </div>
                <span className="text-xs font-semibold flex-shrink-0">{fmtPrice(item.product.salePrice * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Subtotal</span><span>{fmtPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Envío</span>
              <span>{shippingCost === 0 ? "Gratis" : fmtPrice(shippingCost)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold pt-2 border-t border-border">
              <span>Total</span><span>{fmtPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Success ──────────────────────────────────────────────────────────────────

function SuccessView({ onHome }: { onHome: () => void }) {
  const orderNum = `VLT-${Math.floor(Math.random() * 90000) + 10000}`;
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-16 h-16 bg-foreground flex items-center justify-center mb-6">
        <Check className="w-8 h-8 text-background" />
      </div>
      <h1 className="font-['Anton'] text-4xl tracking-wider mb-2">¡PEDIDO CONFIRMADO!</h1>
      <p className="text-muted-foreground mb-1">Número de pedido: <strong className="text-foreground">{orderNum}</strong></p>
      <p className="text-sm text-muted-foreground mb-8">Recibirás un email de confirmación con el seguimiento de tu pedido.</p>
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-10">
        <Truck className="w-4 h-4" />
        <span>Entrega estimada: <strong className="text-foreground">24–72 horas</strong></span>
      </div>
      <button onClick={onHome} className="bg-foreground text-background px-10 py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-foreground/85 transition-colors">
        SEGUIR COMPRANDO
      </button>
    </div>
  );
}

// ─── Catalog View ─────────────────────────────────────────────────────────────

const DEFAULT_FILTERS: FilterState = {
  categories: [], genders: [], sizes: [], brands: [], maxPrice: 300000, inStockOnly: false
};

function CatalogView({
  products,
  filters,
  onFilters,
  search,
  onSelectProduct,
  cart,
  onAddToCart,
  favorites,
  onToggleFavorite,
  catalogRef,
  onAbout,
}: {


  products: Product[];
  filters: FilterState;
  onFilters: (f: FilterState) => void;
  search: string;
  onSelectProduct: (p: Product) => void;
  cart: CartItem[];
  onAddToCart: (p: Product) => void;
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
  catalogRef: React.RefObject<HTMLDivElement | null>;
  onAbout: () => void;
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sort, setSort] = useState("relevancia");

  const filtered = applyFilters(products, filters, search);

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "precio-asc") return a.salePrice - b.salePrice;
    if (sort === "precio-desc") return b.salePrice - a.salePrice;
    if (sort === "descuento") return b.discount - a.discount;
    if (sort === "nuevo") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return 0;
  });

  const activeCount = filters.categories.length + filters.genders.length + filters.sizes.length + filters.brands.length + (filters.inStockOnly ? 1 : 0) + (filters.maxPrice < 200 ? 1 : 0);

  return (
    <div>
      <HeroBanner onShop={() => catalogRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <TrustBar />

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10" ref={catalogRef}>
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-['Anton'] text-3xl md:text-4xl tracking-wider text-foreground">OUTLET</h2>
            <p className="text-xs text-muted-foreground mt-1">Solo productos disponibles para entrega inmediata</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile filter button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 border border-border px-3 py-2 text-xs font-medium hover:bg-muted transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filtros {activeCount > 0 && <span className="bg-accent text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center">{activeCount}</span>}
            </button>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="border border-border px-3 py-2 text-xs font-medium bg-transparent outline-none hover:border-foreground transition-colors cursor-pointer"
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="descuento">Mayor descuento</option>
              <option value="nuevo">Más nuevos</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden md:block">
            <FilterSidebar filters={filters} onChange={onFilters} onReset={() => onFilters(DEFAULT_FILTERS)} total={sorted.length} />
          </div>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {sorted.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <Search className="w-10 h-10 text-muted-foreground/30 mb-4" />
                <p className="text-sm font-medium mb-2">No hay productos</p>
                <p className="text-xs text-muted-foreground mb-6">Prueba ajustando los filtros</p>
                <button onClick={() => onFilters(DEFAULT_FILTERS)} className="text-xs underline underline-offset-2">Limpiar filtros</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-5">
                {sorted.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelect={() => onSelectProduct(p)}
                    onAddToCart={() => onAddToCart(p)}
                    isFavorite={favorites.has(p.id)}
                    onToggleFavorite={() => onToggleFavorite(p.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter sheet */}
      {mobileFiltersOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-xl max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
              <span className="text-sm font-bold uppercase tracking-widest">Filtros</span>
              <button onClick={() => setMobileFiltersOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FilterSidebar filters={filters} onChange={onFilters} onReset={() => onFilters(DEFAULT_FILTERS)} total={sorted.length} />
            </div>
            <div className="p-5 border-t border-border flex-shrink-0">
              <button onClick={() => setMobileFiltersOpen(false)} className="w-full bg-foreground text-background py-4 text-xs font-bold tracking-[0.15em] uppercase">
                VER {sorted.length} RESULTADOS
              </button>
            </div>
          </div>
        </>
      )}


      {/* Footer */}

      <footer className="border-t border-border bg-foreground text-background mt-20">
        <div className="max-w-[1440px] mx-auto px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="font-['Anton'] text-2xl tracking-wider mb-4">SEVEN ONE</p>
              <p className="text-xs text-white/40 leading-relaxed">Outlet de moda premium con entrega inmediata. Solo stock real.</p>
            </div>
          {[
            {
              title: "Ayuda",
              links: [
                "Preguntas frecuentes",
                "Contacto",
                "Seguimiento de pedido",
                "Guía de tallas",
              ],
            },
            {
              title: "Políticas",
              links: [
                "Cambios y devoluciones",
                "Política de privacidad",
                "Términos de uso",
                "Cookies",
              ],
            },
            {
              title: "Empresa",
              links: [
                "Sobre nosotros",
                "Sostenibilidad",
                "Trabaja con nosotros",
                "Prensa",
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-bold uppercase tracking-widest mb-4 text-white/60">
                {col.title}
              </p>

              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(event) => {
                        event.preventDefault();

                        if (link === "Sobre nosotros") {
                          onAbout();
                        }
                      }}
                      className="text-xs text-white/40 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/30">© 2026 SEVEN ONE Outlet. Todos los derechos reservados.</p>
            <div className="flex items-center gap-4">
              {[
                {
                  name: "Instagram",
                  url: "https://www.instagram.com/creativos_71/"
                },
                {
                  name: "TikTok",
                  url: "https://www.tiktok.com/@sevenonecreativos"
                },
                {
                  name: "Facebook",
                  url: "https://www.pinterest.com/sevenonecreativos"
                }
              ].map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-white/30 hover:text-white transition-colors"
                >
                  {social.name}
               </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [products, setProducts] = useState<Product[]>(CATALOG);
  const [view, setView] = useState<View>("catalog");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");
  const catalogRef = useRef<HTMLDivElement>(null);

  // Stock depletion simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(prev => {
        const inStock = prev.filter(p => p.stock > 0);
        if (inStock.length === 0) return prev;
        const target = inStock[Math.floor(Math.random() * inStock.length)];
        return prev.map(p => p.id === target.id ? { ...p, stock: Math.max(0, p.stock - 1) } : p);
      });
    }, 14000);
    return () => clearInterval(interval);
  }, []);

  // Sync selectedProduct with live stock
  useEffect(() => {
    if (selectedProduct) {
      const live = products.find(p => p.id === selectedProduct.id);
      if (live) setSelectedProduct(live);
    }
  }, [products]);

  const addToCart = (product: Product, size: string, color: ColorOption) => {
    const key = `${product.id}-${size}-${color.name}`;
    setCart(prev => {
      const existing = prev.find(i => i.key === key);
      if (existing) return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, size, color, quantity: 1, key }];
    });
    setCartOpen(true);
  };

  const adjustQty = (key: string, delta: number) => {
    setCart(prev => prev.map(i => i.key === key ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  };

  const removeItem = (key: string) => setCart(prev => prev.filter(i => i.key !== key));

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const toggleFav = (id: number) => setFavorites(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const goToProduct = (p: Product) => {
    setSelectedProduct(p);
    setView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setView("catalog");
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  
  const goToAbout = () => {
  setView("about");
  setSelectedProduct(null);
  window.scrollTo({ top: 0, behavior: "smooth" 

  });
  
  
};

  return (
    <div className="min-h-screen bg-background text-foreground font-['DM_Sans',sans-serif]">
      <Header
        cartCount={cartCount}
        favCount={favorites.size}
        onCartOpen={() => setCartOpen(true)}
        onHome={goHome}
        search={search}
        onSearch={setSearch}
        onAbout={goToAbout}
      />

        <main>
          {view === "about" && <AboutPage />}

          {view === "catalog" && (
            <CatalogView
              products={products}
              filters={filters}
              onFilters={setFilters}
              search={search}
              onSelectProduct={goToProduct}
              cart={cart}
              onAddToCart={(p) => goToProduct(p)}
              favorites={favorites}
              onToggleFavorite={toggleFav}
              catalogRef={catalogRef}
              onAbout={goToAbout}
            />
          )}

        {view === "product" && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onBack={goHome}
            onAddToCart={(size, color) => addToCart(selectedProduct, size, color)}
            isFavorite={favorites.has(selectedProduct.id)}
            onToggleFavorite={() => toggleFav(selectedProduct.id)}
            relatedProducts={products.filter(p => p.id !== selectedProduct.id && p.category === selectedProduct.category && p.stock > 0)}
            onSelectRelated={goToProduct}
          />
        )}

        {view === "checkout" && (
          <CheckoutView
            items={cart}
            onBack={() => { setView("catalog"); setCartOpen(true); }}
            onSuccess={() => { setView("success"); setCart([]); setCartOpen(false); }}
          />
        )}

        {view === "success" && <SuccessView onHome={goHome} />}
      </main>

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onQty={adjustQty}
        onRemove={removeItem}
        onCheckout={() => { setCartOpen(false); setView("checkout"); }}
      />
    </div>
  );
}
