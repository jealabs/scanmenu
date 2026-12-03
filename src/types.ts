export type FilterCategory = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type MealResultsProps = {
  meals: FilterCategory[];
  loading: boolean;
  error: string | null;
  retryError: () => void;
};

export type MealCardProps = {
  meal: FilterCategory;
};

export type ErrorMessageProps = {
  error: string;
  retryError: () => void;
};

export type CategorySelectProps = {
  category: string;
  handleCategoryChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
};

export type MealDetailData = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type IdParams = {
  id: string;
};

export type CartItem = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  quantity: number;
};

export type MealDetailProps = {
  onAdd: (meal: MealDetailData) => void;
};
