import Story from "@/components/Story";
import { getSettings } from "@/lib/settings";
import { listPhotoUrls } from "@/lib/photos";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [{ content }, photos] = await Promise.all([getSettings(), listPhotoUrls()]);
  return <Story content={content} photos={photos} />;
}
