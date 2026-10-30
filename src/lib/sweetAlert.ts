/** Sweet Alert **/
import Swal from "sweetalert2";
import { DETAIL } from "./types/config";

export const sweetErrorHandling = async (err: any) => {
  const detail = err?.response?.data?.detail ?? err;
  await Swal.fire({
    icon: "error",
    text: detail ?? DETAIL.SOMETHING_WENT_WRONG,
    showConfirmButton: false,
  });
};

export const sweetTopSuccessAlert = async (
  msg: string,
  duration: number = 2000
) => {
  await Swal.fire({
    position: "top-end",
    icon: "success",
    title: msg,
    showConfirmButton: false,
    timer: duration,
  });
};

export const sweetTopSmallSuccessAlert = async (
  msg: string,
  duration: number = 2000
) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  });
  await Toast.fire({
    icon: "success",
    title: msg,
  });
};
