export default function Intro({ setQuestionsObjects, setIsStarted }) {
	function handleStart() {
		setIsStarted((prevIsStarted) => !prevIsStarted);
		fetch("https://opentdb.com/api.php?amount=5&type=multiple")
			.then((res) => res.json())
			.then((data) => {
				const resultArr = data.results;
				resultArr.map((result) => {
					setQuestionsObjects((prevObjects) => [...prevObjects, result]);
					console.log(result);
				});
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
