import type { Metadata } from "next";

// The page is a client component, which can't export metadata.
export const metadata: Metadata = {
  title: "Register for Youth Ultimate",
  description: "Register for Glenview Ultimate, the youth ultimate frisbee club in Glenview, IL. You can add up to three kids.",
};

export default function RegisterLayout({ children }: { children: React.ReactNode }): React.ReactNode {
  return children;
}
