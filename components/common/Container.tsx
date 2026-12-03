import type { ComponentPropsWithRef } from "react";

export default function Container({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div {...props} className={`section-container ${className ?? ""}`} />;
}
