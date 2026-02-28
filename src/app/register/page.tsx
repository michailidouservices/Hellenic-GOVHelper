"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { LawyerRegistrationForm } from "@/components/lawyers/lawyer-registration-form";
import { useMyLawyerProfile } from "@/hooks/use-lawyers";
import { ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  const t = useTranslations("lawyers");
  const { data: myProfile, isLoading } = useMyLawyerProfile();

  if (isLoading) return <p className="text-sm text-muted-foreground">{t("loading")}</p>;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4 mr-1" />
        {t("searchTab")}
      </Link>
      <LawyerRegistrationForm existingProfile={myProfile} />
    </div>
  );
}
