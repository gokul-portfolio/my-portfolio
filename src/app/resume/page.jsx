import { redirect } from "next/navigation";
import siteContent from "../../content/site.json";

export default function ResumePage() {
  redirect(siteContent.brand?.resumeUrl || "/resume.pdf");
}
