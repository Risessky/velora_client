import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import Header from "@/components/ui/Header";

export default function Home() {
	return (
		<div>
			<Header />
			<ThemeSwitcher />
			<h1 className="bg-green-200 text-4xl dark:bg-red-100">hello</h1>{" "}
		</div>
	);
}
