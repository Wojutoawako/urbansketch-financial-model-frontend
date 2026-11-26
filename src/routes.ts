import { Sidebar } from "@/components/layout/Sidebar";
import { Startup } from "@/pages/Startup";
import type { RouteObject } from "react-router";

export default [
	{
		path: "/",
		Component: Startup
	},
	{
		path: "/home",
		Component: Sidebar
	},
] satisfies RouteObject[]
