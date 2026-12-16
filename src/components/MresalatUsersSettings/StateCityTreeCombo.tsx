'use client';

import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Box, Checkbox, CircularProgress, IconButton, Popover, TextField, Typography } from '@mui/material';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { getMresalatCitiesAction, getMresalatStatesAction } from '@actions/publish/mresalatGeo';

export type GeoComboItem = {
  value: string;
  caption: string;
};

type CityCache = Record<string, GeoComboItem[]>;

function readGeoComboList(raw: unknown): GeoComboItem[] {
  const source = raw && typeof raw === 'object' && 'dataList' in raw ? (raw as { dataList?: unknown }).dataList : raw;
  if (!Array.isArray(source)) return [];

  return source.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const value = row.value == null ? '' : String(row.value);
    const caption = typeof row.caption === 'string' ? row.caption.trim() : '';
    if (!value || !caption || caption === 'null') return [];
    return [{ value, caption }];
  });
}

function selectionSummary(states: GeoComboItem[], citiesByState: CityCache, selected: Set<string>) {
  const parts: string[] = [];

  states.forEach((state) => {
    const cities = citiesByState[state.value];
    if (!cities?.length) return;
    const count = cities.filter((city) => selected.has(city.value)).length;
    if (count === 0) return;
    parts.push(count === cities.length ? state.caption : `${state.caption} (${count.toLocaleString('fa-IR')})`);
  });

  return parts.join('، ');
}

export default function StateCityTreeCombo({
  value,
  onChange,
  disabled = false,
}: {
  value: string[];
  onChange: (cityIds: string[]) => void;
  disabled?: boolean;
}) {
  const citiesRef = useRef<CityCache>({});
  const cityToStateRef = useRef<Record<string, string>>({});
  const inflightRef = useRef<Record<string, Promise<GeoComboItem[] | null>>>({});
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState('');
  const [states, setStates] = useState<GeoComboItem[]>([]);
  const [statesLoading, setStatesLoading] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [loadingStateIds, setLoadingStateIds] = useState<Set<string>>(new Set());
  const [citiesByState, setCitiesByState] = useState<CityCache>({});
  const selected = useMemo(() => new Set(value), [value]);

  const loadStates = async () => {
    if (states.length > 0 || statesLoading) return;
    setStatesLoading(true);
    const result = await getMresalatStatesAction();
    setStatesLoading(false);
    if (!result.success) {
      toast.error(result.message || 'استان‌ها دریافت نشد');
      return;
    }
    setStates(readGeoComboList(result.data));
  };

  const loadCities = (stateId: string) => {
    if (citiesRef.current[stateId]) return Promise.resolve(citiesRef.current[stateId]);
    const pending = inflightRef.current[stateId];
    if (pending) return pending;

    const request = (async () => {
      setLoadingStateIds((current) => new Set(current).add(stateId));
      const result = await getMresalatCitiesAction(stateId);
      setLoadingStateIds((current) => {
        const next = new Set(current);
        next.delete(stateId);
        return next;
      });

      if (!result.success) {
        toast.error(result.message || 'شهرها دریافت نشد');
        return null;
      }

      const cities = readGeoComboList(result.data);
      cities.forEach((city) => {
        cityToStateRef.current[city.value] = stateId;
      });
      citiesRef.current = { ...citiesRef.current, [stateId]: cities };
      setCitiesByState(citiesRef.current);
      return cities;
    })().finally(() => {
      delete inflightRef.current[stateId];
    });

    inflightRef.current[stateId] = request;
    return request;
  };

  const openCombo = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    setAnchor(event.currentTarget);
    void loadStates();
  };

  const toggleExpanded = async (stateId: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(stateId)) next.delete(stateId);
      else next.add(stateId);
      return next;
    });
    if (!citiesByState[stateId]) await loadCities(stateId);
  };

  const hasSelectionInOtherState = (stateId: string) => {
    for (const id of selected) {
      const owner = cityToStateRef.current[id];
      if (owner && owner !== stateId) return true;
    }
    return false;
  };

  const notifySingleStateOnly = (stateId: string) => {
    if (hasSelectionInOtherState(stateId)) {
      toast.info('فقط یک استان قابل انتخاب است؛ انتخاب استان قبلی پاک شد.');
    }
  };

  const setCitiesSelected = (cities: GeoComboItem[], checked: boolean, stateId: string) => {
    if (!checked) {
      const next = new Set(selected);
      cities.forEach((city) => next.delete(city.value));
      onChange([...next]);
      return;
    }
    notifySingleStateOnly(stateId);
    onChange(cities.map((city) => city.value));
  };

  const toggleState = async (state: GeoComboItem) => {
    const cities = citiesByState[state.value] ?? (await loadCities(state.value));
    if (!cities) return;
    const allSelected = cities.length > 0 && cities.every((city) => selected.has(city.value));
    if (!allSelected) notifySingleStateOnly(state.value);
    setCitiesSelected(cities, !allSelected, state.value);
    setExpanded((current) => new Set(current).add(state.value));
  };

  const toggleCity = (cityId: string, stateId: string) => {
    if (selected.has(cityId)) {
      const next = new Set(selected);
      next.delete(cityId);
      onChange([...next]);
      return;
    }
    notifySingleStateOnly(stateId);
    const next = new Set<string>();
    for (const id of selected) {
      if (cityToStateRef.current[id] === stateId) next.add(id);
    }
    next.add(cityId);
    onChange([...next]);
  };

  const normalizedQuery = query.trim();
  const visibleStates = states.filter((state) => {
    if (!normalizedQuery) return true;
    if (state.caption.includes(normalizedQuery)) return true;
    return (citiesByState[state.value] ?? []).some((city) => city.caption.includes(normalizedQuery));
  });

  const summary = selectionSummary(states, citiesByState, selected);

  return (
    <>
      <Box
        component="button"
        type="button"
        disabled={disabled}
        onClick={openCombo}
        dir="rtl"
        sx={{
          width: '100%',
          minHeight: 56,
          px: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          textAlign: 'right',
          bgcolor: '#fff',
          border: '1px solid #C4CDD5',
          borderRadius: '10px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.65 : 1,
        }}>
        <Typography noWrap sx={{ color: summary ? '#393939' : '#919EAB', fontSize: 14 }}>
          {summary || 'انتخاب استان و شهر'}
        </Typography>
        <MdOutlineKeyboardArrowDown size={22} color="#637381" />
      </Box>

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: { width: anchor?.offsetWidth ?? 320, maxWidth: '100%', borderRadius: '12px', mt: 0.5 },
          },
        }}>
        <Box dir="rtl" sx={{ p: 1.25, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <TextField
            size="small"
            value={query}
            placeholder="جستجو"
            onChange={(event) => setQuery(event.target.value)}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
          />

          <Box sx={{ maxHeight: 320, overflowY: 'auto' }}>
            {statesLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                <CircularProgress size={22} />
              </Box>
            )}

            {!statesLoading && visibleStates.length === 0 && (
              <Typography sx={{ color: '#637381', fontSize: 13, textAlign: 'center', py: 2 }}>استانی پیدا نشد</Typography>
            )}

            {visibleStates.map((state) => {
              const cities = citiesByState[state.value] ?? [];
              const visibleCities = normalizedQuery
                ? cities.filter((city) => city.caption.includes(normalizedQuery) || state.caption.includes(normalizedQuery))
                : cities;
              const selectedCount = cities.filter((city) => selected.has(city.value)).length;
              const allSelected = cities.length > 0 && selectedCount === cities.length;
              const loading = loadingStateIds.has(state.value);
              const isOpen = expanded.has(state.value);

              return (
                <Box key={state.value}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      minHeight: 40,
                      gap: 1,
                    }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0, flexShrink: 1 }}>
                      <Typography
                        component="button"
                        type="button"
                        onClick={() => void toggleExpanded(state.value)}
                        sx={{
                          border: 0,
                          bgcolor: 'transparent',
                          textAlign: 'right',
                          cursor: 'pointer',
                          font: 'inherit',
                          color: '#393939',
                          minWidth: 0,
                          p: 0,
                        }}>
                        {state.caption}
                      </Typography>
                      <IconButton size="small" aria-label="شهرها" onClick={() => void toggleExpanded(state.value)} sx={{ flexShrink: 0 }}>
                        {loading ? (
                          <CircularProgress size={16} />
                        ) : (
                          <MdOutlineKeyboardArrowDown
                            size={20}
                            style={{ transform: isOpen ? 'rotate(180deg)' : undefined, transition: 'transform 160ms' }}
                          />
                        )}
                      </IconButton>
                    </Box>
                    <Checkbox
                      size="small"
                      checked={allSelected}
                      indeterminate={!allSelected && selectedCount > 0}
                      onChange={() => void toggleState(state)}
                      inputProps={{ 'aria-label': state.caption }}
                      sx={{ flexShrink: 0, p: 0.5, ml: 'auto' }}
                    />
                  </Box>

                  {isOpen && !loading && (
                    <Box sx={{ pr: 4 }}>
                      {visibleCities.length === 0 && (
                        <Typography sx={{ color: '#637381', fontSize: 12, py: 0.5 }}>شهری برای این استان نیست</Typography>
                      )}
                      {visibleCities.map((city) => (
                        <Box
                          key={city.value}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            minHeight: 36,
                            gap: 1,
                          }}>
                          <Typography sx={{ fontSize: 14, color: '#393939', textAlign: 'right', minWidth: 0 }}>{city.caption}</Typography>
                          <Checkbox
                            size="small"
                            checked={selected.has(city.value)}
                            onChange={() => toggleCity(city.value, state.value)}
                            inputProps={{ 'aria-label': city.caption }}
                            sx={{ flexShrink: 0, p: 0.5, ml: 'auto' }}
                          />
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Popover>
    </>
  );
}
