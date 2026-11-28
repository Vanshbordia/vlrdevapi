'use client';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';

/**
 * Fully static search: the index is downloaded from `/api/search` (a JSON file
 * generated at build time) and queried in the browser. No API or server runs
 * on Cloudflare Pages. The active locale filters the results client-side.
 */
export default function DefaultSearchDialog(props: SharedProps) {
  const { locale } = useI18n();
  const { search, onSearchChange, isLoading, data } = useStaticSearch({ locale });

  return (
    <SearchDialog search={search} onSearchChange={onSearchChange} isLoading={isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={data?.items ?? null} />
      </SearchDialogContent>
    </SearchDialog>
  );
}
