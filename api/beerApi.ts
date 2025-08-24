import { BeerTemperature } from '../types/beer';

export async function fetchBeerTemperature(id: string): Promise<BeerTemperature> {
  const response = await fetch(
    `https://hasydbj5c4gpa2oozfpjpc677a0hxuob.lambda-url.ap-southeast-2.on.aws/sensor/${id}`
  );
  if (!response.ok) throw new Error('Failed to fetch temperature');
  return response.json();
}
