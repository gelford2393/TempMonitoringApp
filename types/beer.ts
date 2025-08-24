import { ImageSourcePropType } from "react-native";

export interface Beer {
  id: string;
  name: string;
  minTemp: number;
  maxTemp: number;
  image: ImageSourcePropType | undefined;
}

export interface BeerTemperature {
  id: string;
  temperature: number;
}
