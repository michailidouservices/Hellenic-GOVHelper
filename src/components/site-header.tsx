"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { Scale, Menu, LogIn, UserPlus, LogOut, Edit } from "lucide-react";
import { useMyLawyerProfile } from "@/hooks/use-lawyers";

export function SiteHeader() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const { user, signOut } = useAuth();
  const { data: myProfile } = useMyLawyerProfile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-6">
          <Scale className="h-5 w-5" />
          <span className="font-semibold text-sm hidden sm:inline">{tCommon("appName")}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 flex-1">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t("search")}
          </Link>
          <Link href="/associations" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t("associations")}
          </Link>
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <div className="w-24">
            <LanguageSwitcher />
          </div>
          {user ? (
            <>
              <Link href="/register">
                <Button variant="outline" size="sm">
                  {myProfile ? (
                    <><Edit className="h-4 w-4 mr-1" />{t("register")}</>
                  ) : (
                    <><UserPlus className="h-4 w-4 mr-1" />{t("register")}</>
                  )}
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-1" />
                {t("signOut")}
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm">
                <LogIn className="h-4 w-4 mr-1" />
                {t("login")}
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle>{tCommon("appName")}</SheetTitle>
              <nav className="flex flex-col gap-4 mt-6">
                <Link href="/" className="text-sm hover:text-foreground transition-colors">
                  {t("search")}
                </Link>
                <Link href="/associations" className="text-sm hover:text-foreground transition-colors">
                  {t("associations")}
                </Link>
                <div className="w-32">
                  <LanguageSwitcher />
                </div>
                {user ? (
                  <>
                    <Link href="/register">
                      <Button variant="outline" size="sm" className="w-full">
                        <UserPlus className="h-4 w-4 mr-1" />
                        {t("register")}
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={signOut} className="w-full justify-start">
                      <LogOut className="h-4 w-4 mr-1" />
                      {t("signOut")}
                    </Button>
                  </>
                ) : (
                  <Link href="/login">
                    <Button variant="outline" size="sm" className="w-full">
                      <LogIn className="h-4 w-4 mr-1" />
                      {t("login")}
                    </Button>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
