import { playerModel } from "./player-model";

export type StatRating = number;

export interface statsPlayer {
  /** Pace (Ritmo / Velocidade: 1-99) */
  club: "legends" | string;

  /** Pace (Ritmo / Velocidade: 1-99) */
  pac: StatRating;

  /** Shooting (Finalização: 1-99) */
  sho: StatRating;

  /** Passing (Passe: 1-99) */
  pas: StatRating;

  /** Dribbling (Drible: 1-99) */
  dri: StatRating;

  /** Defending (Defesa: 1-99) */
  def: StatRating;

  /** Physicality (Físico: 1-99) */
  phy: StatRating;
}
