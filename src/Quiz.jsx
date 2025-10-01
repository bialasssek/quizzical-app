import he from "he";
import { useState } from "react";

export default function Quiz({ questionsObjects }) {
	const [allRadiosSelected, setAllRadiosSelected] = useState(false);
	const [score, setScore] = useState(0);
	const [userAnswers, setUserAnswers] = useState({});

	function handleSubmit(event) {
		event.preventDefault();
		let count = 0;
		let allAnswered = true;
		const formData = new FormData(event.target);
		const answersObj = {};

		questionsObjects.forEach((questionObj, index) => {
			const answer = formData.get(`question-${index + 1}`);
			answersObj[index] = answer;
			if (!answer) {
				allAnswered = false;
			}
			if (questionObj.correct_answer === answer) {
				count = count + 1;
			}
		});

		if (allAnswered) {
			setScore(count);
			setUserAnswers(answersObj);
			setAllRadiosSelected(true);
		} else {
			alert("Please select all answers");
		}
	}

	return (
		<form className="quiz" onSubmit={handleSubmit}>
			{questionsObjects.map((questionObj, questionIndex) => {
				const answers = [
					questionObj.correct_answer,
					...questionObj.incorrect_answers,
				];

				return (
					<section key={questionIndex} className="question-box">
						<label className="question">
							{he.decode(questionObj.question)}
						</label>
						<div className="answer-options">
							{answers.map((answer, answerIndex) => {
								let labelClass = "answer-label";
								if (allRadiosSelected) {
									if (answer === questionObj.correct_answer) {
										labelClass += " correct";
									} else if (
										userAnswers[questionIndex] === answer &&
										answer !== questionObj.correct_answer
									) {
										labelClass += " incorrect";
									} else {
										labelClass += " grayed-out";
									}
								}
								return (
									<div key={answerIndex} className="answer-option">
										<input
											type="radio"
											name={`question-${questionIndex + 1}`}
											id={`q${questionIndex}-answer${answerIndex}`}
											className="answer-radio"
											value={answer}
											disabled={allRadiosSelected}
											defaultChecked={userAnswers[questionIndex] === answer}
										/>
										<label
											htmlFor={`q${questionIndex}-answer${answerIndex}`}
											className={labelClass}
										>
											{he.decode(answer)}
										</label>
									</div>
								);
							})}
						</div>
					</section>
				);
			})}
			{allRadiosSelected ? (
				<div className="quizz-results">
					<p>
						You scored {score}/{questionsObjects.length} correct answers
					</p>
					<button type="button" onClick={() => window.location.reload()}>
						Play Again
					</button>
				</div>
			) : (
				<button type="submit" className="check-answers-btn">
					Check Answers
				</button>
			)}
		</form>
	);
}
