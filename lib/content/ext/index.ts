import type { TopicExt } from "../../types";
import { n1x } from "./n1";
import { n2x } from "./n2";
import { n3x } from "./n3";
import { n4x } from "./n4";
import { n5x } from "./n5";
import { n6x } from "./n6";
import { n7x } from "./n7";
import { n8x } from "./n8";
import { a1x } from "./a1";
import { a2x } from "./a2";
import { a3x } from "./a3";
import { a4x } from "./a4";
import { a5x } from "./a5";
import { a6x } from "./a6";
import { a7x } from "./a7";

/** Mavzu bo‘yicha reja jamlash va matn kengaytmalari (slug → ext) */
export const EXT: Record<string, TopicExt> = {
  n1: n1x,
  n2: n2x,
  n3: n3x,
  n4: n4x,
  n5: n5x,
  n6: n6x,
  n7: n7x,
  n8: n8x,
  a1: a1x,
  a2: a2x,
  a3: a3x,
  a4: a4x,
  a5: a5x,
  a6: a6x,
  a7: a7x,
};
