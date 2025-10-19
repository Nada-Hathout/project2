
import { useNavigate } from 'react-router-dom';
import '../styles/Courses.css'
export default function CourseCard(props){
    const {cardInfo} =props;
    const navigate=useNavigate();

    const handleViewDetails=(id)=>{
      navigate(`/courses/${id}`);
    }
    
    return (
         <div className="card recipe-card shadow h-100 shadow-hover">
                <img
                  src={cardInfo.image}
                  className="card-img-top recipe-img"
                  alt={cardInfo.name}
                />
                <div className="card-body">
                  <h5 className="card-title text-center">{cardInfo.name}</h5>
                  <p className="text-muted text-center small mb-1">
                    ⏱️ Prep: {cardInfo.duration} 
                  </p>
                  <p className="card-text text-center">
                    {cardInfo.objectives.slice(0, 3).join(", ")}...
                  </p>
                </div>
                <div className="card-footer text-center bg-transparent border-0 pb-3">
                  <button className="btn btn-outline-success btn-sm" onClick={()=>handleViewDetails(cardInfo.id)}>
                    View Details
                  </button>
                </div>
              </div>
    )
}

 