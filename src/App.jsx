import { useState } from "react";
import Intro from "./Intro";
import Quiz from "./Quiz";

export default function App() {
	const [isStarted, setIsStarted] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [questionsObjects, setQuestionsObjects] = useState([]);

	return (
		<>
			<div className="yellow-block"></div>
			<div className="blue-block"></div>

			{isStarted ? (
				isLoading ? (
					<Quiz questionsObjects={questionsObjects} />
				) : (
					<h1 className="loading">Loading...</h1>
				)
			) : (
				<Intro
					setIsStarted={setIsStarted}
					setQuestionsObjects={setQuestionsObjects}
					setIsLoading={setIsLoading}
				/>
			)}
		</>
	);
}
