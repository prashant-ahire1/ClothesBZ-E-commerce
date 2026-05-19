import axios from "axios";
import { BASE_URL, getHeaders } from "./constant"

// export const fileUploadAPI = async(data) =>{
//     const url = BASE_URL + `/api/file`;
//     try{
//         const response = await axios(url,{
//             method: "POST",
//             headers:{
//                 ...getHeaders(),
//                 'Content-Type': 'multipart/form-data'
//             },
//             data:data
//         });
//         return response?.data;
//     }
//     catch(err){
//         throw new Error(err);
//     }
// }

export const fileUploadAPI = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:8080/api/file", {
    method: "POST",
    body: formData,
  });

  const fileName = await res.text();

  return `http://localhost:8080/uploads/${fileName}`;
};