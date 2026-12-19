import { useEffect, useState } from "react";
import EventPlaceService from "../../services/EventPlaceService";
import { useNavigate } from "react-router-dom";
import useLoading from "../../hooks/useLoading";
import { RoutesNames } from "../../constants";
import { Button, Card, Col, Container, Row, Stack } from "react-bootstrap";



export default function EventPlaceGetById(){

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id'); 
    
    const UpdateEventPlace = (id) => window.location.href=`/updateEventPlace?id=${id}`;

    const [eventplace, setEventPlace] = useState({});
    const { showLoading, hideLoading } = useLoading();

    const navigate = useNavigate();

    async function EventPlaceById() {

        showLoading();
        await EventPlaceService.getEventPlaceById(id)
        .then((response)=>{
            setEventPlace(response.message);
            hideLoading();
        })
        .catch((e)=>{console.log(e)});
        hideLoading();
    }


    async function DeleteEventPlace(id) {
        showLoading();
        const response =await EventPlaceService.deleteEventPlace(id);
        hideLoading();
        if(response.error){
         alert(response.message);
         return;
        }
      navigate(RoutesNames.EVENTPLACE_GET_ALL);
 
     }

    useEffect(() => {
        EventPlaceById();       
    }, []);


    return (
        <>
           <Container fluid className="p-2 p-md-4">
                <Stack gap={3}>
                    <Row className="justify-content-center">                      
                        <Col key={eventplace.id} xs={12} sm={10} md={8} lg={6}>
                            <Card className="responsive-card h-100">
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{eventplace.placeName}</Card.Title>
                                    <Card.Text className="card-text">
                                        {eventplace.country} <br /> {eventplace.city}
                                        <br /> {eventplace.eventName}
                                    </Card.Text>                                        
                                    <div className="button-group mt-auto">
                                        <Button variant="outline-light" size="sm" onClick={()=>UpdateEventPlace(eventplace.id)} className="flex-grow-1">Promijeni</Button>
                                        <Button variant="outline-danger" size="sm" onClick={()=>DeleteEventPlace(eventplace.id)} className="flex-grow-1">Obriši</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>                     
                    </Row>
                </Stack>
            </Container>

        </>
    )


 

}