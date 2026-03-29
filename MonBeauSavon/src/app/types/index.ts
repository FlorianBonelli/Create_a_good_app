export interface SoapConfig {
  base: string;
  scent: string;
  color: string;
  shape: string;
  engraving: string;
}

export interface RingConfig {
  model: string;
  engraving: string;
}

export interface GiftConfig {
  soap: SoapConfig;
  ring: RingConfig;
}
