import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

import logo from "@/logo.svg";

export function Startup() {
	const disabled = useState(true);

	function onReportUpload(event: React.ChangeEvent<HTMLInputElement>) {
		console.log(`Uploaded ${event.target.files?.item(0)?.name}`);

		disabled[1](false);
	}

	return (
		<div className="flex flex-col h-screen items-center container mx-auto p-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-8 mb-8">
        <img
          src={logo}
          alt="Bun Logo"
          className="h-36 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] scale-120"
        />
      </div>
      <Card className="w-[40%]">
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold">Финансовая модель</CardTitle>
          <CardDescription>
            Загрузите отчёт для начала
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
						className="flex gap-4"
						itemType="application/json"
						action="http://localhost:5207/api/tep/import"
						target="localhost:8080/home"
						encType="multipart/form-data"
						method="POST"
					>
            <Input
							name="file"
							type="file"
							accept=".json"
							title="Загрузите файл отчёта"
							required
							onChange={ onReportUpload }
						/>

            <Button type="submit" variant="outline" disabled={ disabled[0] } >
              Продолжить
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
	);
}
