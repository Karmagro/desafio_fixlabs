import { Humano } from "./humano";

export interface HumanosResponse {
  info: {
    pages: number;
    currentPage: number;
  };
  results: Humano[];
}