import React, { useState } from "react";
import axios from "axios";
import "./SearchForm.css"; // Assuming you will create this CSS file for styling

const SearchForm = () => {
  const [token, setToken] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setToken(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`/quiz/access/${token}`);
      setQuiz(response.data);
      setError("");
    } catch (err) {
      setError("Invalid access token. Please try again.");
      setQuiz(null);
    }
  };

  return (
    <div className='search-form-container'>
      <h2>Enter Access Token to Start Quiz</h2>
      <form onSubmit={handleSubmit} className='search-form'>
        <input
          type='text'
          value={token}
          onChange={handleInputChange}
          placeholder='Enter Access Token'
          className='search-input'
          required
        />
        <button type='submit' className='search-button'>
          Start Quiz
        </button>
      </form>
      {error && <div className='error-message'>{error}</div>}
      {quiz && (
        <div className='quiz-details'>
          <h3>{quiz.title}</h3>
          <p>{quiz.description}</p>
          {/* Add more quiz details or redirect to the quiz start page */}
        </div>
      )}
    </div>
  );
};

export default SearchForm;
