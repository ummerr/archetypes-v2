import type { Dossier } from "../../types";
import { LARRY_ELLISON } from "./larry-ellison";
import { DARIO_AMODEI } from "./dario-amodei";
import { STEVE_JOBS } from "./steve-jobs";
import { JENSEN_HUANG } from "./jensen-huang";
import { GEOFFREY_HINTON } from "./geoffrey-hinton";
import { SAM_ALTMAN } from "./sam-altman";

// Dossiers are registered here as they clear the pipeline. Whether one is
// *rendered* is decided by manifest.ts, not by its presence in this list.
export const TITANS_DOSSIERS: Dossier[] = [LARRY_ELLISON, DARIO_AMODEI, STEVE_JOBS, JENSEN_HUANG, GEOFFREY_HINTON, SAM_ALTMAN];
