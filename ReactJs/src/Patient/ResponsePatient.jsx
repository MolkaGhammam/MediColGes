import axios from "axios";
import React, { useEffect, useState } from "react";
import { base_url } from "../baseUrl";
import FormComponent from "./FormComponent";

function ResponsePatient() {
  const [reponseByUsrId, setReponseByUsrId] = useState([]);
  const [ListeResponse, setListeResponse] = useState([]);
  const accessToken = localStorage.getItem("accessToken");
  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  };
  const userId = localStorage.getItem("USER_ID");
  // useEffect(() => {
  //   axios
  //     .get(`${base_url}/response/rep/by/user/${userId}`, axiosConfig)
  //     .then((response) => {
  //       console.log(response);
  //       // set(response.data.projects);
  //     })
  //     .catch((error) => {
  //       alert(error);
  //     });
  // }, []);

  useEffect(() => {
    axios
      .get(`${base_url}/response/rep/by/user/${userId}`, axiosConfig)
      .then(async (response) => {
        const listeResponse = response.data.listebyuser;
        const updatedListeResponse = await Promise.all(
          listeResponse.map(async (responseItem) => {
            const updatedAnswers = await Promise.all(
              responseItem.answers.map(async (answer) => {
                try {
                  const fieldDetails = await axios.get(
                    `${base_url}/response/get/formfiled/${answer.field}`
                  );
                  const fieldTitle = fieldDetails.data.inputDetails.label;
                  console.log(fieldDetails.data);
                  return { ...answer, title: fieldTitle };
                } catch (error) {
                  console.error(
                    `Error fetching field details for field ID ${answer.field}:`,
                    error
                  );
                  return answer;
                }
              })
            );
            return { ...responseItem, answers: updatedAnswers };
          })
        );
        const groupedResponses = groupResponsesByForm(updatedListeResponse);
        setListeResponse(groupedResponses);
      })
      .catch((error) => {
        alert(error);
      });
  }, []);

  const groupResponsesByForm = (responses) => {
    const groupedResponses = {};
    responses.forEach((responseItem) => {
      const formId = responseItem.form._id;
      if (!groupedResponses[formId]) {
        groupedResponses[formId] = {
          formId,
          formFields: responseItem.form.formFields,
          responses: [],
          formName: responseItem.form.title,
        };
      }
      groupedResponses[formId].responses.push(responseItem);
    });
    return Object.values(groupedResponses);
  };
  return (
    <div className="col-lg-8 col-xl-9">
      <div className="pt-0">
        <div className="container vstack gap-4">
          <div className="page-content-wrapper ">
            {/* Title */}
            <div className="row">
              <h4 className="text-center text-justify  my-1 my-md-5">
                <strong>
                  "Consultation de Mes Réponses aux Formulaires Médicaux"
                </strong>
              </h4>
            </div>
            {ListeResponse.map((group) => (
              <FormComponent
                key={group.formId}
                formId={group.formId}
                formName={group.formName}
                formFields={group.formFields}
                responses={group.responses}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResponsePatient;
