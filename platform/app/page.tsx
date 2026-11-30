import raw from "../.generated/manifest.json";
import type {CatalogManifest} from "../src/catalog/types";
import Academy from "../src/ui/Academy";
export default function Page(){return <Academy manifest={raw as CatalogManifest}/>}
