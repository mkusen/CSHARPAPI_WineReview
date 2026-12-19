import { useEffect, useState } from "react";
import TastingService from "../../services/TastingService";
import useLoading from "../../hooks/useLoading";
import { Button, Card, Col, Container, Row, Stack } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { RoutesNames } from "../../constants";

export default function TastingGetById() {

  const UpdateTasting = (id) => window.location.href=`/updateTasting?id=${id}`;

  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id'); 

  const { showLoading, hideLoading } = useLoading();
  const [tasting, setTasting] = useState([]);
  const navigate = useNavigate();

  async function TastingById() {
    showLoading();
    await TastingService.getTastingByID(id)
      .then((response) => {
        setTasting(response.message);
        hideLoading();
      })
      .catch((e) => { console.log(e) });
      hideLoading();
  }
  async function DeleteTasting() {
    showLoading();
    const response =await TastingService.deleteTasting(id);
    hideLoading();
    if(response.error){
     alert(response.message);
     return;
  
    }     
    navigate(RoutesNames.TASTING_GET_ALL);
    hideLoading();
 }

 useEffect(() => {
  TastingById();
}, []);

return (
  <>
      <Container fluid className="p-2 p-md-4">
          <Stack gap={3}>
              <Row className="justify-content-center">
                  <Col key={tasting.id} xs={12} sm={10} md={8} lg={6}>
                      <Card className="responsive-card h-100">
                          <Card.Body className="d-flex flex-column">
                              <div className="mb-3">
                                  <h5 className='colorBlue'>Restoran:</h5>
                                  <Card.Title>{tasting.eventName}</Card.Title>
                              </div>
                              <div className="mb-3">
                                  <h5 className='colorBlue'>Vino:</h5>
                                  <Card.Subtitle className="text-muted">{tasting.wineName}</Card.Subtitle>
                              </div>
                              <div className="mb-3">
                                  <h5 className="colorBlue">Recenzija:</h5>
                                  <Card.Text className="card-text">{tasting.review}</Card.Text>
                              </div>
                              <div className="mb-3">
                                  <h5 className='colorBlue'>Recenzent:</h5>
                                  <Card.Subtitle className="text-muted">{tasting.reviewerName}</Card.Subtitle>
                              </div>
                              <div className="button-group mt-auto">
                                  <Button variant="outline-light" size="sm" onClick={()=>UpdateTasting(tasting.id)} className="flex-grow-1">Promijeni</Button>
                                  <Button variant="outline-danger" size="sm" onClick={()=>DeleteTasting(tasting.id)} className="flex-grow-1">Obriši</Button>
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