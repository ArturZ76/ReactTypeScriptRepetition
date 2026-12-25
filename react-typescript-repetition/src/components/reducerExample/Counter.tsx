import { useReducer } from "react";
type CounterState = {
    count: number
}

type UpdateAction = {
    type: "increment" | "decrement";
    payload: number;
}

type ResetAction = {
    type: 'reset'
}

type CounterAction = UpdateAction | ResetAction;

const initialState = { count: 0 }

function reducer(state: CounterState, action: CounterAction) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + action.payload };
        case 'decrement':
            return { count: state.count - action.payload };
        case 'reset':
            return initialState;
        default:
            return state;
    }
}

export function Counter() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <>
            Count: {state.count}
            <button
                className="py-1 px-2 bg-green-400 rounded text-2xl font-semibold text-white w-[20%]"
                onClick={() => dispatch({ type: 'increment', payload: 10 })}
            >
                Increment 10
            </button>
            <button
                className="py-1 px-2 bg-red-400 rounded text-2xl font-semibold text-white mt-2 w-[20%]"
                onClick={() => dispatch({ type: 'decrement', payload: 10 })}>
                Decrement
            </button>

            <button
                className="py-1 px-2 bg-blue-400 rounded text-2xl font-semibold text-white mt-2 w-[20%]"
                onClick={() => dispatch({
                    type: 'reset'
                })}>
                Reset
            </button>
        </>
    )
}