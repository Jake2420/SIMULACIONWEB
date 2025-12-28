import { useEffect } from "react";

const ResetConsulta = ({ triggerNextStep }) => {
  useEffect(() => {
    triggerNextStep({ trigger: "intro" });
  }, [triggerNextStep]);

  return null;
};

export default ResetConsulta;
