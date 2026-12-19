import { useEffect, useState } from "react";
import EventPlaceService from "../../services/EventPlaceService";
import useLoading from "../../hooks/useLoading";
import { Button, Card, Col, Container, Form, Pagination, Row, Stack } from "react-bootstrap";


export default function EventPlaceGetAll() {

    const UpdateEventPlace = (id) => window.location.href=`/updateEventPlace?id=${id}`;

    const [eventplaces, setEventPlaces] = useState();   
    const { showLoading, hideLoading } = useLoading();    
    const [page, setPage] = useState(1);
    const [condition, setCondition] = useState('');

    async function EventPlacesGet() {
        showLoading();
        const response = await EventPlaceService.getPages(page, condition);
        hideLoading();
        if (response.error) {
            alert('Nije moguće dohvatiti podatke');
            return;
        }
        if (response.message.length == 0) {
            setPage(page - 1);
            return;
        }
        setEventPlaces(response.message);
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
        EventPlacesGet(); 
     }

     function changeCondition(e) {
        if (e.nativeEvent.key == "Enter") {
            setPage(1);
            setCondition(e.nativeEvent.srcElement.value);
        }
    }

     function nextPage() {
        setPage(page + 1);
      }
    
      function previousPage() {
        if(page==1){
            return;
        } 
        setPage(page - 1);
      }    

      function Search(e) {
        if(e.nativeEvent.key == "Enter"){
            console.log('Enter')
            setPage(1);
            setCondition(e.nativeEvent.srcElement.value);
            setEventPlaces([]);
             
        }
    }

    useEffect(() => {       
        EventPlacesGet();
       }, [page, condition]);

    return (
        <>
            <Container fluid className="p-2 p-md-4">
                <h4 className="mb-4">Svi restorani</h4>
                
                <Row className="mb-4">
                    <Col xs={12} sm={8} md={6} lg={4} className="search-input-container">
                        <Form.Control
                           type='text'
                           name='searchbar'
                           placeholder='unosite slova za pretragu [Enter]' 
                           maxLength={255}
                           defaultValue='' 
                           onKeyUp={Search}
                        />
                    </Col>
                </Row>

                <div className="pagination-container">
                    <Pagination size="sm">
                        <Pagination.Prev onClick={previousPage} />
                        <Pagination.Item disabled>{page}</Pagination.Item> 
                        <Pagination.Next onClick={nextPage} />
                    </Pagination>
                </div>

                <Stack gap={3}>                
                    <Row className="g-3">
                        {eventplaces && eventplaces.map((e) => (
                            <Col key={e.id} xs={12} sm={6} lg={4} xl={3}>
                                <Card className="responsive-card h-100">
                                    <Card.Body className="d-flex flex-column">
                                        <Card.Title>{e.placeName}</Card.Title>
                                        <Card.Subtitle className="mb-2 text-muted text-truncate">{e.city}, {e.country}</Card.Subtitle>
                                        <div className="button-group mt-auto">
                                            <Button variant="outline-light" size="sm" onClick={()=>UpdateEventPlace(e.id)} className="flex-grow-1">Promijeni</Button>
                                            <Button variant="outline-danger" size="sm" onClick={()=>DeleteEventPlace(e.id)} className="flex-grow-1">Obriši</Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Stack>

                <div className="pagination-container">
                    <Pagination size="sm">
                        <Pagination.Prev onClick={previousPage} />
                        <Pagination.Item disabled>{page}</Pagination.Item> 
                        <Pagination.Next onClick={nextPage} />
                    </Pagination>
                </div>
            </Container>

        </>
    )

   
}

