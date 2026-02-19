import { FaGithub, FaGoogle } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

export const SocialLinks = () => {
  return (
    <Field
      className="flex justify-center items-center"
      orientation="horizontal"
    >
      <Button variant="link" type="button">
        <FaGoogle />
        Continue with Google
      </Button>
      <Button variant="link" type="button">
        <FaGithub />
        Continue with Github
      </Button>
    </Field>
  );
};
