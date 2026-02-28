"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LawyerSearch } from "@/components/lawyers/lawyer-search";
import { useAuth } from "@/hooks/use-auth";
import { useMyLawyerProfile } from "@/hooks/use-lawyers";
import { Scale, UserPlus, Edit } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("lawyers");
  const { user } = useAuth();
  const { data: myProfile } = useMyLawyerProfile();

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
        </div>
        {user && (
          <Link href="/register">
            <Button>
              {myProfile ? (
                <><Edit className="h-4 w-4 mr-2" />{t("editProfile")}</>
              ) : (
                <><UserPlus className="h-4 w-4 mr-2" />{t("registerButton")}</>
              )}
            </Button>
          </Link>
        )}
      </div>

      {/* Search */}
      <LawyerSearch />
    </div>
  );
}
