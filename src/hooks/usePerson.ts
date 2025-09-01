
import { Productapi } from "../url/ProductApi";

export const Person = async () => {
  try {
    const res = await Productapi.get("/persons", {
      params: { _quantity: 50},
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
