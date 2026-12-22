import type { Dossier } from "../../types";
import { LARRY_ELLISON } from "./larry-ellison";
import { DARIO_AMODEI } from "./dario-amodei";
import { STEVE_JOBS } from "./steve-jobs";
import { JENSEN_HUANG } from "./jensen-huang";
import { GEOFFREY_HINTON } from "./geoffrey-hinton";
import { SAM_ALTMAN } from "./sam-altman";
import { DEMIS_HASSABIS } from "./demis-hassabis";
import { FEI_FEI_LI } from "./fei-fei-li";
import { ILYA_SUTSKEVER } from "./ilya-sutskever";
import { PETER_THIEL } from "./peter-thiel";
import { ELON_MUSK } from "./elon-musk";
import { SATYA_NADELLA } from "./satya-nadella";
import { YOSHUA_BENGIO } from "./yoshua-bengio";
import { YANN_LECUN } from "./yann-lecun";
import { TIMNIT_GEBRU } from "./timnit-gebru";

// Dossiers are registered here as they clear the pipeline. Whether one is
// *rendered* is decided by manifest.ts, not by its presence in this list.
export const TITANS_DOSSIERS: Dossier[] = [LARRY_ELLISON, DARIO_AMODEI, STEVE_JOBS, JENSEN_HUANG, GEOFFREY_HINTON, SAM_ALTMAN, DEMIS_HASSABIS, FEI_FEI_LI, ILYA_SUTSKEVER, PETER_THIEL, ELON_MUSK, SATYA_NADELLA, YOSHUA_BENGIO, YANN_LECUN, TIMNIT_GEBRU];
