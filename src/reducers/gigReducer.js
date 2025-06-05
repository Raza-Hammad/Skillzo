export const INITIAL_STATE = {
  userId: JSON.parse(localStorage.getItem("currentUser"))?._id,
  title: "",
  cat: "",
  cover: "",
  images: [],
  desc: "",
  shortTitle: "",
  shortDesc: "",
  deliveryTime: 0,
  revisionNumber: 0,
  features: [],
  price: 0,
};

export const gigReducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_INPUT":
      // Convert numeric fields to numbers
      if (
        ["deliveryTime", "revisionNumber", "price"].includes(action.payload.name)
      ) {
        return {
          ...state,
          [action.payload.name]: Number(action.payload.value),
        };
      }
      return {
        ...state,
        [action.payload.name]: action.payload.value,
      };
    case "ADD_IMAGES":
      return {
        ...state,
        cover: action.payload.cover,
        images: action.payload.images,
      };
    case "ADD_FEATURE": {
      const trimmed = action.payload.trim();
      if (!trimmed || state.features.includes(trimmed)) return state;
      return {
        ...state,
        features: [...state.features, trimmed],
      };
    }
    case "REMOVE_FEATURE":
      return {
        ...state,
        features: state.features.filter(
          (feature) => feature !== action.payload
        ),
      };
    case "RESET":
      return { ...INITIAL_STATE, userId: state.userId };
    default:
      return state;
  }
};