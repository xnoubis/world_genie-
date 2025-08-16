
export enum MetricName {
  WAR = 'World-Absent Reconstruction',
  BS = 'Behavioral Sufficiency',
  GC = 'Generative Compatibility',
}

export interface Metric {
  name: MetricName;
  abbreviation: 'WAR' | 'BS' | 'GC';
  description: string;
  test: string;
  value: number;
}

export interface WfiDataPoint {
  epoch: number;
  wfi: number;
}
