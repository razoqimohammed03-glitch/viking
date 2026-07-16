'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'; // shadcn dialog
import { SlidersHorizontal } from 'lucide-react';

interface Filters {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  material: string;
  size: string;
  sort: string;
}

export function FilterSidebar({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}) {
  const FilterContent = () => (
    <div className="space-y-6">
      <Input
        placeholder="Sök tjänst..."
        value={filters.search}
        onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
      />
      <div>
        <label className="text-sm font-medium">Kategori</label>
        <select
          className="mt-1 block w-full rounded-lg border p-2"
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
        >
          <option value="">Alla</option>
          <option value="Soffor">Soffor</option>
          <option value="Mattor">Mattor</option>
          <option value="Madrasser">Madrasser</option>
          <option value="Fåtöljer">Fåtöljer</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Input
          placeholder="Min pris"
          type="number"
          value={filters.minPrice}
          onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
        />
        <Input
          placeholder="Max pris"
          type="number"
          value={filters.maxPrice}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Sortera</label>
        <select
          className="mt-1 block w-full rounded-lg border p-2"
          value={filters.sort}
          onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
        >
          <option value="default">Standard</option>
          <option value="price_asc">Pris lågt-högt</option>
          <option value="price_desc">Pris högt-lågt</option>
          <option value="rating">Bäst betyg</option>
        </select>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <h2 className="text-lg font-semibold mb-4">Filter</h2>
        <FilterContent />
      </aside>
      {/* Mobile filter dialog */}
      <div className="lg:hidden mb-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filter
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <h2 className="text-lg font-semibold">Filter</h2>
            <FilterContent />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}