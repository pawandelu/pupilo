import React from "react";
import { useParams } from "react-router-dom";
import PopiloDetils from "../popilo/popilo-detils/PopiloDetils";

const Topic = () => {
  const { cardName } = useParams();

  return (
    <>
      <PopiloDetils />
    </>
  );
};

export default Topic;
