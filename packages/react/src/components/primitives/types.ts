import type { DataRecord } from "@visora/core";

export type GenericDatum = DataRecord;

export type SeriesPrimitiveProps<T extends GenericDatum> = {
  color?: string | undefined;
};
