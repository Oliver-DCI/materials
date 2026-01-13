
// ##. Typ- definition
export type CounterState = {
  count: number;
};

// ## 2. InitialState initialisieren
export const InitialState: CounterState = { count: 0 };

// ## 3. Actionen erstellen
export type CounterAction =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset" };

// ## 4. Action implementieren
export const functionReducer = (state: CounterState, action: CounterAction) => {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "decrement":
      return {
        ...state,
        count: state.count > 0 ? state.count - 1 : 0,
      };
    case "reset":
      return InitialState;
    default:
      return state;
  }
};
