import { Button, Card } from "antd";
import React, { useState } from "react";
import { DownloadOutlined } from "@ant-design/icons";
import "./ListeResponse.css";
import ShowImg from "../ShowImg/ShowImg";
function CardResponse({ formName, formFields, responses }) {
  console.log("ola", formName);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [url, setUrl] = useState("");
  const handleShowModal = (urlImg) => {
    setIsModalOpen(true);
    setUrl(urlImg);
  };
  <ShowImg
    url={url}
    setIsModalOpen={setIsModalOpen}
    isModalOpen={isModalOpen}
  />;
  return (
    <>
      {" "}
      <h6 className="responseTitle mt-5 text-center">
        Réponses aux Différents Champs du Formulaire : {formName}
      </h6>
      <div className="row g-4">
        {responses.map((response, index) => (
          <div className="col-md-6 col-lg-4 col-xxl-3">
            <div className="card border h-100">
              <div className="dropdown position-absolute top-0 end-0 m-3">
                <a
                  href="#"
                  className="btn btn-sm btn-light btn-round small mb-0"
                  role="button"
                  id="dropdownShare1"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-three-dots fa-fw" />
                </a>

                <ul
                  className="dropdown-menu dropdown-w-sm dropdown-menu-end min-w-auto shadow rounded"
                  aria-labelledby="dropdownShare1"
                >
                  <li>
                    <a className="dropdown-item" href="#">
                      <i className="bi bi-pencil-square fa-fw me-2" />
                      Edit
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      <i className="bi bi-trash fa-fw me-2" />
                      Remove
                    </a>
                  </li>
                </ul>
              </div>
              {/* Card body */}
              <div className="card-body text-center pb-0">
                {/* Avatar Image */}
                <div className="avatar avatar-xl flex-shrink-0 mb-3">
                  <img
                    src="public/assets/rep.png"
                    alt=""
                    className="img-fluid w-50 text-center mb-4 mt-0"
                  />
                </div>

                <h5 className="mb-1">Lori Stevens</h5>
                <small>
                  <i className="bi bi-geo-alt me-1" />
                  Los Angeles, USA
                </small>
                {/* Info and rating */}
                <div className="d-flex justify-content-between mt-3">
                  <h6 className="mb-0 small">
                    <span className="fw-light">Total listings:</span> 04
                  </h6>
                  <h6 className="mb-0 small">
                    4.5
                    <i className="fa-solid fa-star text-warning ms-1" />
                  </h6>
                </div>
              </div>
              {/* card footer */}
              <div className="card-footer d-flex gap-3 align-items-center">
                <a
                  href="admin-agent-detail.html"
                  className="btn btn-sm btn-primary-soft mb-0 w-100"
                >
                  View detail
                </a>
                <a href="#" className="btn btn-sm btn-light flex-shrink-0 mb-0">
                  <i className="bi bi-envelope" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default CardResponse;
