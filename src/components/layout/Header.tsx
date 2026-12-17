import { Download, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useMockData } from "@/pages/Startup";
import { useState } from "react";

interface HeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs: string[];
}

export function Header({ title }: HeaderProps) {
	const mock = useMockData();
	const [conceptId, setConceptId] = useState(mock[0]?.Id)

  return (
    <header className="border-b border-sidebar-border bg-sidebar sticky top-0 z-10">
			<div className="flex justify-between items-center px-8 py-3">
				<div className="flex gap-3">
					<h1 className="text-2xl font-bold text-primary mb-1">{title}</h1>

					<Select defaultValue={conceptId} onValueChange={setConceptId} >
						<SelectTrigger
							className="
							border-none
							bg-popover
							h-auto
							p-4
							text-base
							font-semibold
							text-primary
							focus:ring-0"
						>
							<SelectValue placeholder="Выберите вариант" />
						</SelectTrigger>
						{/* Выбор варианта застройки */}
						<SelectContent>
							{mock.map((el, i) => {
								return (
									<SelectItem key={i} value={el.Id} >{el.Name}</SelectItem>
								);
							})}
						</SelectContent>
					</Select>
				</div>

				{/* Buttons */}
				<div className="flex gap-x-3">
					<Button variant={"ghost"} size={"icon"} className="group">
						<Save className="w-4 h-4 group-hover:text-secondary" />
					</Button>

					<Button variant={"ghost"} size={"icon"} className="group">
						<Download className="w-4 h-4 group-hover:text-secondary" />
					</Button>
				</div>

				{/* Account */}
				<div className="flex items-center justify-center w-8 h-8 rounded-full bg-popover outline-1 outline-ring">
					<UserRound className="w-5 h-5 text-primary" />
				</div>
			</div>
    </header>
  );
}
