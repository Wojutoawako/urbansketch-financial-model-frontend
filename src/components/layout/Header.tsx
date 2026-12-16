import { Download, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs: string[];
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="border-b border-sidebar-border bg-sidebar sticky top-0 z-10">
			<div className="flex justify-between items-center px-8 py-3">
				<h1 className="text-2xl font-bold text-primary mb-1">{title}</h1>

				<div className="flex gap-x-3">
					<Button variant={"ghost"} size={"icon"} className="group">
						<Download className="w-4 h-4 group-hover:text-secondary" />
					</Button>

					<Button variant={"ghost"} size={"icon"} className="group">
						<Save className="w-4 h-4 group-hover:text-secondary" />
					</Button>
				</div>

				<div className="flex items-center justify-center w-8 h-8 rounded-full bg-popover outline-1 outline-ring">
					<UserRound className="w-5 h-5 text-primary" />
				</div>
			</div>
    </header>
  );
}
