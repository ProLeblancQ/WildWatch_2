export interface Observation {
  id: string;
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  imageUri?: string; 
  createdAt: Date;
  updatedAt: Date;
}

export interface ObservationFormData {
  name: string;
  description?: string;
  imageUri?: string;
}

export interface CreateObservationData extends ObservationFormData {
  latitude: number;
  longitude: number;
}
