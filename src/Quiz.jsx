import he from "he";

export default function Quiz({ questionsObjects }) {
	function handleSubmit(formData) {
		console.log(formData.get("question-1"));
	}

	return (
		<form className="quiz" action={handleSubmit}>
			{questionsObjects.map((questionObj, questionIndex) => {
				// Combine and shuffle answers
				const answers = [
					questionObj.correct_answer,
					...questionObj.incorrect_answers,
				].sort(() => Math.random() - 0.5); // Shuffle answers

				return (
					<section key={questionIndex} className="question-box">
						<label className="question">
							{he.decode(questionObj.question)}
						</label>
						<div className="answer-options">
							{answers.map((answer, answerIndex) => (
								<div key={answerIndex} className="answer-option">
									<input
										type="radio"
										name={`question-${questionIndex + 1}`}
										id={`q${questionIndex}-answer${answerIndex}`}
										className="answer-radio"
										value={answer}
									/>
									<label
										htmlFor={`q${questionIndex}-answer${answerIndex}`}
										className="answer-label"
									>
										{answer}
									</label>
								</div>
							))}
						</div>
					</section>
				);
			})}
			<button type="submit" className="check-answers-btn">
				Check Answers
			</button>
		</form>
	);
}
