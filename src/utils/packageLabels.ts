const ACCOMMODATION: Record<string, string> = {
  threeStarHotel: 'Hotel Me 3 Yje',
  fourStarHotel: 'Hotel Me 4 Yje',
  fiveStarHotel: 'Hotel Me 5 Yje',
  resort: 'Resort',
};

const MEAL_PLANS: Record<string, string> = {
  ultraAllInclusive: 'Ultra All Inclusive',
  allInclusive: 'All Inclusive',
  breakfastDinner: 'Mengjesi dhe Darka',
  breakfastOnly: 'Breakfast Only',
};

export const formatAccommodation = (accomodation: string) =>
  ACCOMMODATION[accomodation] || accomodation;

export const formatMealPlan = (meal: string) => MEAL_PLANS[meal] || meal;
