// FormComponent.jsx
import { Button, Card } from "antd";
import React, { useState } from "react";
import classes from "./FormComponent.module.css";
import ShowImg from "../Forms/ResponsesModule/ShowImg/ShowImg";
import { DownloadOutlined } from "@ant-design/icons";
const FormComponent = ({ formName, formFields, responses }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [url, setUrl] = useState("");
  const handleShowModal = (urlImg) => {
    setIsModalOpen(true);
    setUrl(urlImg);
  };
  console.log(responses);
  return (
    <div className="row d-flex mt-5">
      <div className="d-flex justify-content-end">
        <button
          className="btn btn-outline-danger"
          onClick={() => {
            console.log();
          }}
        >
          Delete
        </button>
      </div>
      <div>
        {" "}
        <h6 className={classes.formName}>
          Réponses aux Différents Champs du Formulaire : {formName}
        </h6>
      </div>
      <ShowImg
        url={url}
        setIsModalOpen={setIsModalOpen}
        isModalOpen={isModalOpen}
      />
      <div className={classes.responseCards}>
        {responses.map((response, index) => (
          <Card key={index} className={classes.responseCard}>
            <img
              src="public/assets/rep.png"
              alt=""
              className="img-fluid w-50 text-center mb-4 mt-0"
            />

            <ul className={classes.responseList}>
              {/* {response.answers.map((answer) => (
                <li key={answer.field} className={classes.responseItem}>
                  <strong className={classes.answerTitle}>
                    {answer.title}:
                  </strong>{" "}
                  {answer.value}
                </li>
              ))} */}
              {response.answers.map((answer) => (
                <li key={answer.field} className={classes.responseItem}>
                  <strong className={classes.answerTitle}>
                    {answer.title}:
                  </strong>{" "}
                  {answer.value.includes(".jpg") ||
                  answer.value.includes(".jpeg") ||
                  answer.value.includes(".png") ||
                  answer.value.includes(".gif") ||
                  answer.value.includes(".bmp") ? (
                    <div className="zoom-effect">
                      <img
                        src={answer.value}
                        className="card-img-top img-fluid mx-3"
                        alt="card image"
                        onMouseEnter={() => handleShowModal(answer.value)}
                        // onMouseLeave={handleCloseModal}
                        style={{ maxHeight: "100px", objectFit: "contain" }}
                      />
                      {/* Mettez ici votre composant de modal pour afficher l'image */}
                    </div>
                  ) : answer.value.includes(".pdf") ||
                    answer.value.includes(".docx") ||
                    answer.value.includes(".pptx") ||
                    answer.value.includes(".gz") ||
                    answer.value.includes(".pptx") ? (
                    <Button
                      size="small"
                      type="primary"
                      href={answer.value}
                      icon={<DownloadOutlined />}
                    >
                      Télécharger
                    </Button>
                  ) : (
                    <strong className="  mx-2">{answer.value}</strong>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FormComponent;
