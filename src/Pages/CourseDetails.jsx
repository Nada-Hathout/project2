import { useParams, useSearchParams } from "react-router-dom";

export default function CourseDetails() {
    const param=useParams();
    const [id] = useSearchParams();
    console.log(param.id);
     console.log(id);
return(


    <>
    <h1>Course Details Page</h1>

    </>
)



}