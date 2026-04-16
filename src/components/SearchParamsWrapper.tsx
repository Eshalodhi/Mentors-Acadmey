"use client";

import { useSearchParams } from "next/navigation";

interface SearchParamsWrapperProps {
  children: (courseQuery: string | null) => React.ReactNode;
}

export default function SearchParamsWrapper({ children }: SearchParamsWrapperProps) {
  const searchParams = useSearchParams();
  const courseQuery = searchParams.get("course");
  
  return <>{children(courseQuery)}</>;
}