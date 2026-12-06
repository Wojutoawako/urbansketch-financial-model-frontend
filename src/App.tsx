import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { type Results as R } from "@/types";
import routes from "@/routes";
import { createContext, useContext, useState } from "react";

interface Results {
	results: R | undefined
	recalculate?: (res: R) => void
}

const ResultsContext = createContext<Results>({
	results: undefined
})

export function useResults() {
	return useContext(ResultsContext)
}

export function App() {
	const [res, setRes] = useState<R>()
	const router = createBrowserRouter(routes)

  return (
		<div className="dark bg-background">
			<ResultsContext value={ { results: res, recalculate: setRes} } >
				<RouterProvider router={router} />
			</ResultsContext>
		</div>
  );
}

export default App;
