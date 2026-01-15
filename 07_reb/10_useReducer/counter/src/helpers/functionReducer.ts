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
  | { type: "reset" }
  | { type: "add_value"; payload: number };

//  | { type: "add_value"; payload: number | "" };

/*   const increment = ( x: number, y: number):number => {
    return x + y
  }
 */
// ## 4. Action implementieren
export const functionReducer = (state: CounterState, action: CounterAction) => {
  switch (action.type) {
    case "increment":
      /* 
        10 + 100, 
        ...state:= aktueller soll übernommen werden  : 10
        count: 10 + 100
      */
      return { ...state, count: state.count + 1 };
    case "decrement":
      return {
        ...state,
        count: state.count > 0 ? state.count - 1 : 0,
      };
    case "reset":
      return InitialState;

    /* 
        // ## Unsere Actiion "add_value" soll entweder string oder number akzeptieren
        1) 10  + "xhxh"  :=  0
        2) 10 + 12 := 22
        Ausdruck ? Anwe1 (true): Anwei2(false)
      */
    case "add_value":
      return {
        ...state,
        count: state.count + action.payload,

        //count: state.count + (action.payload === "" ? 0 : action.payload),
      };
    default:
      return state;
  }
};
