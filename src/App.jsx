import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useReducer,
  createContext,
  useContext,
  lazy,
  Suspense,
  useLayoutEffect,
  useTransition,
  useDeferredValue,
  useId,
  forwardRef,
  useImperativeHandle,
} from 'react';

// For this environment, we'll use a simple alert replacement.
const showAlert = (message) => console.log(message);

// ----------------------------------------------------------------------------------
// 1. JSX, Basic Component, Fragment
// ----------------------------------------------------------------------------------
function Welcome({ name }) {
  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800">Hello, {name}!</h1>
    </>
  );
}

// ----------------------------------------------------------------------------------
// 2. useState Hook and Event Handling
// ----------------------------------------------------------------------------------
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex items-center space-x-4 p-4 bg-white shadow-md rounded-lg">
      <p className="text-xl">Count: <span className="font-semibold text-blue-600">{count}</span></p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition-colors"
      >
        Increase
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 3. Conditional Rendering and Props
// ----------------------------------------------------------------------------------
function Greeting({ isLoggedIn }) {
  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-xl font-semibold">
        {isLoggedIn ? "Welcome back!" : "Please log in."}
      </h3>
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 4. Lists and Keys
// ----------------------------------------------------------------------------------
function FruitList() {
  const fruits = ["Apple", "Banana", "Mango"];
  return (
    <ul className="list-disc list-inside p-4 bg-white shadow-md rounded-lg">
      {fruits.map((fruit, index) => (
        <li key={index} className="text-gray-700">
          {fruit}
        </li>
      ))}
    </ul>
  );
}

// ----------------------------------------------------------------------------------
// 5. Forms and Controlled Components
// ----------------------------------------------------------------------------------
function MyForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(`Submitted: ${name}`);
  }

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <form onSubmit={handleSubmit} className="flex items-center space-x-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors"
        >
          Submit
        </button>
      </form>
      {message && <p className="mt-2 text-sm text-green-700">{message}</p>}
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 6. useEffect Hook and useRef Hook
// ----------------------------------------------------------------------------------
function TimerInput() {
  const inputRef = useRef(null);

  useLayoutEffect(() => {
    // This will run synchronously after the component has rendered
    if (inputRef.current) {
      console.log('useLayoutEffect: input element rendered');
    }
  }, []);

  useEffect(() => {
    // This effect runs once after the initial render
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <input
        ref={inputRef}
        placeholder="Autofocus input"
        className="border border-gray-300 p-2 rounded-lg"
      />
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 7. Memoization (React.memo, useMemo) and useCallback Hook
// ----------------------------------------------------------------------------------
const ExpensiveComponent = React.memo(({ value }) => {
  return <p className="text-lg">Memoized Value: <span className="font-semibold text-purple-600">{value}</span></p>;
});

function MemoExample() {
  const [number, setNumber] = useState(0);
  const memoizedValue = useMemo(() => number * 2, [number]);
  const increment = useCallback(() => setNumber(n => n + 1), []);
  return (
    <div className="p-4 bg-gray-100 rounded-lg flex items-center space-x-4">
      <button
        onClick={increment}
        className="px-4 py-2 bg-purple-500 text-white font-bold rounded-full hover:bg-purple-600 transition-colors"
      >
        Increment
      </button>
      <ExpensiveComponent value={memoizedValue} />
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 8. useReducer Hook
// ----------------------------------------------------------------------------------
function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    default:
      throw new Error();
  }
}

function ReducerExample() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div className="p-4 bg-white shadow-md rounded-lg flex items-center space-x-4">
      <p className="text-xl">Reducer Count: <span className="font-semibold text-orange-600">{state.count}</span></p>
      <button
        onClick={() => dispatch({ type: 'increment' })}
        className="w-10 h-10 bg-orange-500 text-white font-bold rounded-full text-2xl hover:bg-orange-600 transition-colors"
      >
        +
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 9. Context API
// ----------------------------------------------------------------------------------
const ThemeContext = createContext();

function ThemedBox() {
  const theme = useContext(ThemeContext);
  return (
    <div
      className={`p-4 rounded-lg font-bold transition-colors ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-900'}`}
    >
      Theme is {theme}
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 10. Error Boundary
// ----------------------------------------------------------------------------------
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? <h1 className="text-red-500 text-xl font-bold p-4 bg-white rounded-lg shadow-md">Something went wrong.</h1> : this.props.children;
  }
}

function ProblematicComponent() {
  // This component intentionally throws an error to demonstrate the ErrorBoundary.
  throw new Error("Intentional Error");
}

// ----------------------------------------------------------------------------------
// 11. Code Splitting (lazy, Suspense)
// ----------------------------------------------------------------------------------
const LazyMessage = lazy(() => Promise.resolve({ default: () => <p className="text-lg italic p-4 bg-gray-100 rounded-lg">Lazy Loaded Component!</p> }));

// ----------------------------------------------------------------------------------
// 12. Custom Hook
// ----------------------------------------------------------------------------------
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount(count + 1);
  return [count, increment];
}

function CustomHookExample() {
  const [count, increment] = useCounter();
  return (
    <div className="flex items-center space-x-4 p-4 bg-white shadow-md rounded-lg">
      <p className="text-xl">Custom Hook Count: <span className="font-semibold text-teal-600">{count}</span></p>
      <button
        onClick={increment}
        className="px-4 py-2 bg-teal-500 text-white font-bold rounded-full hover:bg-teal-600 transition-colors"
      >
        Add
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------------------
// 13. Higher Order Components (HOC)
// ----------------------------------------------------------------------------------
function withGreeting(Component) {
  return function EnhancedComponent(props) {
    return (
      <div className="p-4 bg-gray-100 rounded-lg">
        <p className="text-sm text-gray-500">Hello from HOC</p>
        <Component {...props} />
      </div>
    );
  };
}

function Profile({ name }) {
  return <p className="text-lg font-semibold">This is the Profile of {name}</p>;
}

const GreetedProfile = withGreeting(Profile);

// ----------------------------------------------------------------------------------
// 14. Additional React 18+ Hooks and Features
// ----------------------------------------------------------------------------------

// `useId` for generating a stable, unique ID.
function UniqueIdExample() {
  const id = useId();
  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <label htmlFor={id} className="block text-gray-700">Unique ID for Input:</label>
      <input id={id} className="border border-gray-300 p-2 rounded-lg mt-2" placeholder="Input with unique ID" />
    </div>
  );
}

// `forwardRef` and `useImperativeHandle` for exposing a custom handle from a child to a parent.
const FancyButton = forwardRef(({ label }, ref) => {
  const localRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => {
      localRef.current.focus();
      localRef.current.style.backgroundColor = '#d1d5db';
    },
    reset: () => {
      localRef.current.style.backgroundColor = '';
    }
  }));

  return (
    <button ref={localRef} className="px-4 py-2 bg-blue-500 text-white rounded-full">
      {label}
    </button>
  );
});

function ImperativeHandleExample() {
  const buttonRef = useRef(null);

  const handleFocus = () => {
    if (buttonRef.current) {
      buttonRef.current.focus();
    }
  };
  const handleReset = () => {
    if (buttonRef.current) {
      buttonRef.current.reset();
    }
  };
  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-100 rounded-lg">
      <FancyButton ref={buttonRef} label="Focus/Reset Me" />
      <button onClick={handleFocus} className="px-4 py-2 bg-gray-700 text-white rounded-full">Focus</button>
      <button onClick={handleReset} className="px-4 py-2 bg-gray-700 text-white rounded-full">Reset</button>
    </div>
  );
}

// `useTransition` and `useDeferredValue` for Concurrent React
function UseTransitionExample() {
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);
    startTransition(() => {
      const longList = Array(20000).fill(value).map((item, index) => item + index);
      setList(longList);
    });
  };

  const deferredInput = useDeferredValue(input);

  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <h4 className="text-xl font-bold mb-2">useTransition & useDeferredValue</h4>
      <input
        type="text"
        value={input}
        onChange={handleInputChange}
        className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Type here..."
      />
      {isPending && <p className="mt-2 text-blue-500">Loading...</p>}
      <p className="mt-2 text-sm text-gray-500">Deferred Value: {deferredInput}</p>
      <div className="h-40 overflow-y-auto mt-2 border border-gray-300 rounded-lg p-2">
        {list.map((item, index) => (
          <div key={index} className="text-xs">{item}</div>
        ))}
      </div>
    </div>
  );
}


// ----------------------------------------------------------------------------------
// Main App Component
// ----------------------------------------------------------------------------------
function App() {
  return (
    <React.StrictMode>
      <div className="bg-gray-50 min-h-screen p-8 font-sans">
        <div className="max-w-4xl mx-auto space-y-8">
          <ThemeContext.Provider value="dark">
            <div className="space-y-4">
              <Welcome name="Vishak" />
              <Greeting isLoggedIn={true} />
              <Counter />
              <FruitList />
            </div>

            <div className="space-y-4">
              <MyForm />
              <TimerInput />
              <MemoExample />
            </div>

            <div className="space-y-4">
              <ReducerExample />
              <ThemedBox />
              <CustomHookExample />
              <GreetedProfile name="Jane" />
            </div>
            
            <div className="space-y-4">
              <UniqueIdExample />
              <ImperativeHandleExample />
            </div>

            <ErrorBoundary>
              <div className="p-4 bg-white shadow-md rounded-lg">
                <h4 className="text-xl font-bold mb-2">Error Boundary</h4>
                {/* <ProblematicComponent /> */}
                <p>Uncomment `ProblematicComponent` to see the error boundary in action.</p>
              </div>
            </ErrorBoundary>
            
            <div className="space-y-4">
              <h4 className="text-xl font-bold mb-2 p-4 bg-gray-100 rounded-lg">Code Splitting</h4>
              <Suspense fallback={<p className="text-lg p-4 bg-gray-100 rounded-lg">Loading lazy component...</p>}>
                <LazyMessage />
              </Suspense>
            </div>

            <div className="space-y-4">
              <UseTransitionExample />
            </div>
          </ThemeContext.Provider>
        </div>
      </div>
    </React.StrictMode>
  );
}

export default App;
