import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CarBrand, CarEra, CarStatus } from '../../data/cars';

export type SortOption = 'year-desc' | 'year-asc' | 'power-desc' | 'name-asc';

interface FilterBarProps {
  selectedBrand: 'Semua' | CarBrand;
  onSelectBrand: (brand: 'Semua' | CarBrand) => void;
  selectedEra: 'Semua' | CarEra;
  onSelectEra: (era: 'Semua' | CarEra) => void;
  selectedStatus: 'Semua' | CarStatus;
  onSelectStatus: (status: 'Semua' | CarStatus) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  onReset: () => void;
  totalCount: number;
}

const brands: ('Semua' | CarBrand)[] = [
  'Semua',
  'Nissan',
  'Toyota',
  'Honda',
  'Mazda',
  'Subaru',
  'Mitsubishi',
];

const eras: ('Semua' | CarEra)[] = ['Semua', '80-an', '90-an', '2000-an'];

const statuses: ('Semua' | CarStatus)[] = [
  'Semua',
  'Show Car',
  'Daily',
  'Project',
  'Dijual',
];

export default function FilterBar({
  selectedBrand,
  onSelectBrand,
  selectedEra,
  onSelectEra,
  selectedStatus,
  onSelectStatus,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onReset,
  totalCount,
}: FilterBarProps) {
  const hasActiveFilter =
    selectedBrand !== 'Semua' ||
    selectedEra !== 'Semua' ||
    selectedStatus !== 'Semua' ||
    searchQuery.trim() !== '';

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-xl mb-10 space-y-5">
      {/* Top Row: Search Input, Sort Select & Result Counter */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#E11D2E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari model, kode sasis (BNR34, JZA80, AE86, FD3S), atau mesin (RB26, 2JZ)..."
            aria-label="Cari mobil JDM"
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] focus:border-[#B30B0B] text-sm text-neutral-900 dark:text-[#F5F0F0] placeholder:text-neutral-400 dark:placeholder:text-[#B8A9A9]/60 focus:outline-none transition-colors"
          />
        </div>

        {/* Sort & Reset Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
            <SlidersHorizontal className="w-4 h-4 text-[#E11D2E]" />
            <label htmlFor="sort-cars" className="text-xs font-mono text-[#B8A9A9]">
              URUTKAN:
            </label>
            <select
              id="sort-cars"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-xs font-mono font-bold text-neutral-900 dark:text-[#F5F0F0] focus:outline-none cursor-pointer"
            >
              <option value="year-desc" className="bg-[#120708] text-[#F5F0F0]">
                Tahun (Terbaru)
              </option>
              <option value="year-asc" className="bg-[#120708] text-[#F5F0F0]">
                Tahun (Klasik)
              </option>
              <option value="power-desc" className="bg-[#120708] text-[#F5F0F0]">
                Tenaga (HP Tertinggi)
              </option>
              <option value="name-asc" className="bg-[#120708] text-[#F5F0F0]">
                Nama (A - Z)
              </option>
            </select>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#8A0303]/20 hover:bg-[#8A0303] text-[#E11D2E] hover:text-[#F5F0F0] border border-[#8A0303]/50 text-xs font-mono font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <span className="px-3.5 py-2.5 rounded-2xl bg-[#8A0303]/15 border border-[#8A0303]/40 text-xs font-mono font-bold text-[#E11D2E]">
            {totalCount} UNIT DITEMUKAN
          </span>
        </div>
      </div>

      {/* Bottom Row: Animated Scrollable Filter Chips (Brand, Era, Status) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-neutral-200/70 dark:border-[#261012]">
        {/* Brand Filter */}
        <div className="lg:col-span-6">
          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#B8A9A9] mb-2">
            Merek Pabrikan (Manufacturer)
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {brands.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => onSelectBrand(brand)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F0F0]'
                      : 'bg-neutral-100 dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] hover:text-neutral-900 dark:hover:text-[#F5F0F0] border border-neutral-200 dark:border-[#261012]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brandFilterPill"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#8A0303] shadow-sm -z-10"
                    />
                  )}
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        {/* Era Filter */}
        <div className="lg:col-span-3">
          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#B8A9A9] mb-2">
            Era Dekade
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {eras.map((era) => {
              const active = selectedEra === era;
              return (
                <button
                  key={era}
                  type="button"
                  onClick={() => onSelectEra(era)}
                  className={`relative px-3 py-1.5 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F0F0]'
                      : 'bg-neutral-100 dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eraFilterPill"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#8A0303] -z-10"
                    />
                  )}
                  {era}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Filter */}
        <div className="lg:col-span-3">
          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#B8A9A9] mb-2">
            Status Garasi
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {statuses.map((st) => {
              const active = selectedStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onSelectStatus(st)}
                  className={`relative px-3 py-1.5 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#F5F0F0]'
                      : 'bg-neutral-100 dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="statusFilterPill"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#8A0303] -z-10"
                    />
                  )}
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
