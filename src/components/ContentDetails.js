//import { useTestimonialsContext } from "../hooks/useTestimonialsContext";

//import formatDistanceToNow from 'date-fns/formatDistanceToNow'

const ContentDetails = ({content}) =>{

    //const { dispatch } = useTestimonialsContext();


    /*const handleClick = async () =>{
        const response = await fetch('https://portfolio-web-api.azurewebsites.net/api/testimonials/'+testimonial._id,{
            method:'DELETE'
        })

        const json = await response.json();

        if(response.ok)
        {
            dispatch({type:'DELETE_TESTIMONIAL',payload:json})
        }
    }*/

    return(
        <div className="testimonial-details">
            <p>{content.contentLongText}<br/><br/><strong>{content.contentType}</strong></p><br/>
            <p></p>
        </div>
    )
}

export default ContentDetails