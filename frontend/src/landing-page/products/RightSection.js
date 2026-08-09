import React from "react";

function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL
}) {
  return (
    <div className="container mt-5 pt-5">
      <div className="row align-items-center">

        <div className="col-md-4 offset-md-1">
          <h2 className="fw-normal mb-4">{productName}</h2>

          <p className="fs-6 text-muted lh-lg">
            {productDescription}
          </p>

          <a
            href={learnMore}
            className="text-decoration-none"
          >
            Learn more →
          </a>
        </div>

        <div className="col-md-6">
          <img
            src={imageURL}
            className="img-fluid"
            alt={productName}
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;
