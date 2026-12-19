import { Timer } from "lucide-react";
import { Heading } from "./components/Heading";
import "./styles/global.css";
import "./styles/theme.css";

export function App() {
	return (
		<>
			<Heading>
				Oie
				<button>
					<Timer />
				</button>
			</Heading>
			<p>
				commodi pariatur numquam incidunt ducimus, soluta quis beatae voluptates
				esse alias nemo vitae laudantium et inventore. Reprehenderit ullam
				accusantium animi?
			</p>
		</>
	);
}
