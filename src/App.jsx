import { useState } from "react";
import Intro from "./Intro";
import Quiz from "./Quiz";

export default function App() {
	const [isStarted, setIsStarted] = useState(false);
	const [questionsObjects, setQuestionsObjects] = useState([]);

	return (
		<>
			<div className="yellow-block"></div>
			<div className="blue-block"></div>

			{isStarted ? (
				<Quiz questionsObjects={questionsObjects} />
			) : (
				<Intro
					setIsStarted={setIsStarted}
					setQuestionsObjects={setQuestionsObjects}
				/>
			)}
		</>
	);
}
