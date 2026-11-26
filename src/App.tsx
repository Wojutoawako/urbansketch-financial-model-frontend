import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "@/routes";

export function App() {
	const router = createBrowserRouter(routes)

  return (
		<div className="dark bg-background">
			<RouterProvider router={router} />
		</div>
  );
}

export default App;
