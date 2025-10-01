export default function Intro({
	setQuestionsObjects,
	setIsStarted,
	setIsLoading,
}) {
	function handleStart() {
		setIsStarted((prevIsStarted) => !prevIsStarted);
		function shuffle(arr) {
			return [...arr].sort(() => Math.random() - 0.5);
		}

		fetch("https://opentdb.com/api.php?amount=5&type=multiple")
			.then((res) => res.json()) // <-- missing in your code
			.then((data) => {
				const resultArr = data.results.map((result) => ({
					...result,
					allAnswers: shuffle([
						result.correct_answer,
						...result.incorrect_answers,
					]),
				}));
				setQuestionsObjects(resultArr);
				setIsLoading(true);
			})
			.catch((err) => console.error(err));
	}
	return (
		<section className="intro">
			<h1 className="intro-title">Quizzical</h1>
			<h2 className="intro-subtitle">Challenge yourself with Quizzical</h2>
			<button className="start-quiz-btn" onClick={handleStart}>
				Start quiz
			</button>
		</section>
	);
}
