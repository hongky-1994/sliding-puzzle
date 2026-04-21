import clsx from "clsx";
import type { ClassArray } from "clsx";

export const cn = (...classNames: ClassArray) => clsx(classNames);
