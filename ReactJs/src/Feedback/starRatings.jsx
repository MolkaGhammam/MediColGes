import React, { useState, useEffect } from "react";
import "./StarRatings.css"; // Import the CSS file with updated styles

// StarRating component
const StarRating = ({
  rating,
  color,
  size,
  onHoverRating,
  onSelectRating,
  index,
}) => {
  const totalStars = 5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const [hoveredStar, setHoveredStar] = useState(null);

  const handleStarHover = (index) => {
    setHoveredStar(index + 1);
    onHoverRating(index + 1); // Call the onHoverRating callback
  };

  const handleStarLeave = () => {
    setHoveredStar(null);
    onHoverRating(null); // Reset hover rating when mouse leaves
  };

  const handleStarClick = (index) => {
    onSelectRating(index + 1); // Call the onSelectRating callback
  };

  const getDescription = (index) => {
    switch (index) {
      case 1:
        return "Abysmal";
      case 2:
        return "Bad";
      case 3:
        return "Ok";
      case 4:
        return "Good";
      case 5:
        return "Excellent";
      default:
        return "";
    }
  };

  const renderStars = () => {
    const stars = [];

    for (let i = 0; i < totalStars; i++) {
      let starClassName = "fa fa-star";
      if (i < fullStars) {
        starClassName += " rating-color";
      } else if (i === fullStars && hasHalfStar) {
        starClassName += " fa-star-half-alt rating-color";
      }

      const starStyle = {
        color: i < (hoveredStar || rating) ? color : "#cecece",
        fontSize: size,
      };

      stars.push(
        <span
          key={i}
          className="star"
          data-value={i + 1}
          onMouseEnter={() => handleStarHover(i)}
          onMouseLeave={handleStarLeave}
          onClick={() => handleStarClick(i)}
        >
          <i className={starClassName} style={starStyle}></i>
          <span className="star-notification">{getDescription(i + 1)}</span>
        </span>
      );
    }

    return stars;
  };

  return <div className="ratings">{renderStars()}</div>;
};

// CircleRating component
const CircleRating = ({ rating, color, size, onSelectRating }) => {
  const totalCircles = 7;
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedDescription, setSelectedDescription] = useState("");

  const handleCircleClick = (value) => {
    setSelectedRating(value);
    setSelectedDescription(getDescription(value));
    onSelectRating(value);
  };

  const getDescription = (index) => {
    switch (index) {
      case 1:
        return "completely disagree";
      case 2:
        return "disagree";
      case 3:
        return "somewhat disagree";
      case 4:
        return "indifferent";
      case 5:
        return "somewhat agree";
      case 6:
        return "agree";
      case 7:
        return "completely agree";
      default:
        return "";
    }
  };

  const renderCircles = () => {
    const circles = [];

    for (let i = 1; i <= totalCircles; i++) {
      const circleStyle = {
        backgroundColor: i === selectedRating ? color : "#cecece",
        width: size,
        height: size,
        borderRadius: "50%",
        margin: "0 5px",
        cursor: "pointer",
        display: "inline-block", // Ensure circles are displayed inline
      };

      circles.push(
        <div
          key={i}
          className="circle"
          style={circleStyle}
          onClick={() => handleCircleClick(i)}
        ></div>
      );
    }

    return circles;
  };

  return (
    <div className="circle-container">
      <div className="circle-row">{renderCircles()}</div>
      {selectedDescription && (
        <div className="selected-description">{selectedDescription}</div>
      )}
    </div>
  );
};

// Main component
export default function RatingSystem({ feedback }) {
  const [starRating, setStarRating] = useState(0);
  const [circleRating, setCircleRating] = useState(0);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    feedback_type: "general_feedback",
    questions: [" "], // Initialize an empty array for questions
  });

  useEffect(() => {
    if (feedback) {
      setFormData({
        title: feedback?.feedback?.title || "",
        description: feedback?.feedback?.description || "",
        feedback_type: feedback?.feedback?.feedback_type || "general_feedback",
        questions: feedback?.feedback?.questions || [], // Set questions if available
      });
      console.log("feedback : ", feedback);
      console.log("test");
    }
  }, [feedback]);
  const handleStarSelectRating = (rating) => {
    setStarRating(rating);
  };


  const handleCircleSelectRating = (rating) => {
    setCircleRating(rating);
  };
  const handleShowStarRating = (data) => {
    setDataObject(data);
    // Your other logic here
  };

  return (
    <div>
      {/* <div className="height-100 container d-flex justify-content-center align-items-center">
        <div className="card p-3">

          <div className="d-flex justify-content-between align-items-center">
            <h6 className="review-count">How comprehensive do you find the data collection  ?</h6>

            <StarRating
              rating={starRating}
              color="#fbc634"
              size="32px"
              onHoverRating={() => {}}
              onSelectRating={handleStarSelectRating}
            />
          </div>
        </div>
      </div> */}
      <br />

      <div className="height-100 container d-flex justify-content-center align-items-center">
        <div className="card p-3">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="review-count">
              Are you confident in the qualifications or expertise ?
            </h6>
            <br />
            <CircleRating
              rating={circleRating}
              color="#fbc634"
              size="32px"
              onSelectRating={handleCircleSelectRating}
            />
          </div>
        </div>
      </div>
      <div className="height-100 container d-flex justify-content-center align-items-center">
        <div className="card p-3">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="review-count">
              Can you easily provide feedback or seek assistance ? ?
            </h6>
            <br />
            <CircleRating
              rating={circleRating}
              color="#fbc634"
              size="32px"
              onSelectRating={handleCircleSelectRating}
            />
          </div>
        </div>
      </div>

      {/*  */}
      {/* Questions */}
      {/* {formData.questions.map((question, index) => (
        <div key={index} className="col-lg-12">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <label className="form-label">Question {index + 1}</label>
              <input
                name={`name-${index}`}
                type="text"
                className="form-control"
                placeholder={`Question ${index + 1}`}
                value={question.name || ""}
                onChange={(event) => handleQuestionChange(index, event)}
              />
              <div className="form-text">Enter question text.</div>
            </div>
            <div className="col-lg-4">
              <label className="form-label">Type</label>
              <input
                name={`type-${index}`}
                type="text"
                className="form-control"
                placeholder={`Type ${index + 1}`}
                value={question.type || ""}
                onChange={(event) => handleQuestionChange(index, event)}
              />
              <div className="form-text">Enter the type of rating.</div>
            </div>
            <div className="col-lg-2">
              <button
                type="button"
                className="btn btn-danger mt-2"
                onClick={() => deleteQuestion(index)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))} */}
      {/*  */}
    </div>
  );
}
