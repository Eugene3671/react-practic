import { useMutation, useQueryClient } from "@tanstack/react-query";
import css from "./TaskForm.module.css";
import { Field, Form, Formik } from "formik";
import { createPortal } from "react-dom";
import * as Yup from "yup";
import { addUser } from "../../services/Api";

interface TaskForpmProp {
  onCancel: () => void;
}

function TaskForm({ onCancel }: TaskForpmProp) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onCancel();
    },
  });

  const validationSchema = Yup.object({
    name: Yup.string().min(2, "Min 2 char").required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
  });

  return createPortal(
    <div className={css.modalBackdrop}>
      <div className={css.modalContent}>
        <Formik
          initialValues={{ name: "", email: "" }}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => {
            mutation.mutate(values);
            actions.resetForm();
          }}
        >
          <Form>
            <fieldset>
              <legend>User Info</legend>

              <label htmlFor="username">Username</label>
              <Field type="text" name="name" />

              <label htmlFor="email">Email</label>
              <Field type="email" name="email" />
            </fieldset>

            <button type="submit">Add User</button>
          </Form>
        </Formik>
      </div>
    </div>,
    document.body
  );
}

export default TaskForm;
