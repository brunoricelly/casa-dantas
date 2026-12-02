/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    session?: import('./utils/auth').SessionUser | null;
  }
}
