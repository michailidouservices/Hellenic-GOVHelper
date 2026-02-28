"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useLawyerSearch, useBarAssociations } from "@/hooks/use-lawyers";
import { LawyerCard } from "./lawyer-card";
import { ALL_PRACTICE_AREAS, ALL_LAWYER_LANGUAGES } from "@/types";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import type { LawyerSearchParams } from "@/types";

export function LawyerSearch() {
  const t = useTranslations("lawyers");
  const tAreas = useTranslations("practiceAreas");
  const tLangs = useTranslations("lawyerLanguages");

  const [searchParams, setSearchParams] = useState<LawyerSearchParams>({
    page: 1,
    page_size: 20,
  });
  const [queryInput, setQueryInput] = useState("");

  const { data: associations } = useBarAssociations();
  const { data: searchResult, isLoading } = useLawyerSearch(searchParams);

  const handleSearch = () => {
    setSearchParams((prev) => ({ ...prev, query: queryInput || undefined, page: 1 }));
  };

  const handleFilterChange = (key: keyof LawyerSearchParams, value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      [key]: value === "all" ? undefined : value,
      page: 1,
    }));
  };

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder={t("searchPlaceholder")}
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="pl-9"
          />
        </div>
        <Button onClick={handleSearch}>{t("searchTab")}</Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Select
          value={searchParams.practice_area || "all"}
          onValueChange={(v) => handleFilterChange("practice_area", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("filterPracticeArea")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allPracticeAreas")}</SelectItem>
            {ALL_PRACTICE_AREAS.map((area) => (
              <SelectItem key={area} value={area}>
                {tAreas(area as never)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={searchParams.language || "all"}
          onValueChange={(v) => handleFilterChange("language", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("filterLanguage")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allLanguages")}</SelectItem>
            {ALL_LAWYER_LANGUAGES.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {tLangs(lang as never)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={searchParams.bar_association_id || "all"}
          onValueChange={(v) => handleFilterChange("bar_association_id", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("filterBarAssociation")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allBarAssociations")}</SelectItem>
            {(associations || []).map((assoc) => (
              <SelectItem key={assoc.id} value={assoc.id}>
                {assoc.name_el}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          placeholder={t("filterCity")}
          value={searchParams.city || ""}
          onChange={(e) => handleFilterChange("city", e.target.value || "all")}
        />
      </div>

      {/* Results */}
      {isLoading ? (
        <p className="text-sm text-slate-500">{t("loading")}</p>
      ) : searchResult && searchResult.results.length > 0 ? (
        <>
          <p className="text-sm text-slate-500">
            {t("totalResults", { count: searchResult.total })}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResult.results.map((lawyer) => (
              <LawyerCard key={lawyer.id} lawyer={lawyer} />
            ))}
          </div>

          {/* Pagination */}
          {searchResult.total_pages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={searchResult.page <= 1}
                onClick={() => setSearchParams((prev) => ({ ...prev, page: (prev.page || 1) - 1 }))}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                {t("previous")}
              </Button>
              <span className="text-sm text-slate-600">
                {t("page")} {searchResult.page} {t("of")} {searchResult.total_pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={searchResult.page >= searchResult.total_pages}
                onClick={() => setSearchParams((prev) => ({ ...prev, page: (prev.page || 1) + 1 }))}
              >
                {t("nextPage")}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-500">{t("noResults")}</p>
          <p className="text-sm text-slate-400 mt-1">{t("noResultsHint")}</p>
        </div>
      )}
    </div>
  );
}
